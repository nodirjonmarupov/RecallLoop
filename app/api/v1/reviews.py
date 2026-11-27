from datetime import date, datetime, timezone
from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.api.deps import get_current_user
from app.database.session import get_db
from app.models import Review, ReviewStatus, Topic, User
from app.schemas.review import ReviewHistoryResponse, ReviewResponse

router = APIRouter(prefix="/reviews", tags=["Reviews"])


@router.get("/today", response_model=list[ReviewResponse])
async def get_today_reviews(
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    today = date.today()

    result = await db.execute(
        select(Review)
        .join(Review.topic)
        .options(selectinload(Review.topic))
        .where(
            Topic.user_id == current_user.id,
            Review.review_date <= today,
            Review.status == ReviewStatus.PENDING,
        )
        .order_by(Review.review_date)
    )

    reviews = result.scalars().all()

    return [
        {
            "id": r.id,
            "topic_id": r.topic_id,
            "topic_title": r.topic.title,
            "topic_notes": r.topic.notes,
            "review_date": r.review_date,
            "status": r.status,
            "completed_at": r.completed_at,
            "sent_at": r.sent_at,
        }
        for r in reviews
    ]


@router.patch("/{review_id}/complete", response_model=ReviewResponse)
async def complete_review(
    review_id: UUID,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    result = await db.execute(
        select(Review)
        .join(Review.topic)
        .where(
            Review.id == review_id,
            Topic.user_id == current_user.id,
        )
    )
    review = result.scalar_one_or_none()

    if review is None:
        raise HTTPException(
            status_code=404,
            detail="Review not found",
        )

    if review.status == ReviewStatus.PENDING:
        review.status = ReviewStatus.COMPLETED
        review.completed_at = datetime.now(timezone.utc)

        await db.commit()
        await db.refresh(review)

    return review


@router.get("/history", response_model=list[ReviewHistoryResponse])
async def get_review_history(
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    result = await db.execute(
        select(Review, Topic.title)
        .join(Review.topic)
        .where(
            Topic.user_id == current_user.id,
            Review.status == ReviewStatus.COMPLETED,
        )
        .order_by(Review.completed_at.desc())
    )

    rows = result.all()

    return [
        {
            "id": review.id,
            "topic_id": review.topic_id,
            "topic_title": topic_title,
            "review_date": review.review_date,
            "completed_at": review.completed_at,
        }
        for review, topic_title in rows
    ]
