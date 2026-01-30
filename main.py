from datetime import date
from enum import Enum
from uuid import UUID

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class UserRank(str, Enum):
    COUCH_POTATO = "couch_potato"
    GYM_NEWBIE = "gym_newbie"
    WEEKEND_WARRIOR = "weekend_warrior"
    GYM_REGULAR = "gym_regular"
    GYM_RAT = "gym_rat"
    IRON_ADDICT = "iron_addict"
    GAINS_GOBLIN = "gains_goblin"
    BEAST_MODE = "beast_mode"
    SWOLE_PATROL = "swole_patrol"
    GYM_LEGEND = "gym_legend"


class User(BaseModel):
    id: UUID
    username: str
    xp: int = 0
    rank: UserRank = UserRank.COUCH_POTATO
    current_streak: int = 0
    total_workouts: int = 0


class CheckIn(BaseModel):
    id: int
    user_id: UUID
    check_in_date: date
    xp_earned: int


class Item(BaseModel):
    id: int
    name: str
    description: str | None = None
    price: float
    tax: float | None = None


@app.get("/")
def main():
    return {"message": "Hello World"}


@app.get("/dashboard")
def dashboard():
    return


@app.get("/profile")
def profile():
    return


@app.get("/api/items")
def get_items():
    return [
        {
            "id": 1,
            "name": "Laptop",
            "description": "High-performance laptop with 16GB RAM",
            "price": 999.99,
            "tax": 150.00,
        },
        {
            "id": 2,
            "name": "Wireless Mouse",
            "description": "Ergonomic wireless mouse with USB receiver",
            "price": 29.99,
            "tax": 4.50,
        },
        {
            "id": 3,
            "name": "USB-C Cable",
            "description": "robust bru",
            "price": 12.99,
            "tax": None,
        },
        {
            "id": 4,
            "name": "Mechanical Keyboard",
            "description": "RGB backlit mechanical keyboard with Cherry MX switches",
            "price": 149.99,
            "tax": 22.50,
        },
        {
            "id": 5,
            "name": "Phone Stand",
            "description": "Magnetic and wireless charging",
            "price": 15.99,
            "tax": None,
        },
        {
            "id": 6,
            "name": "External SSD",
            "description": "1TB portable SSD with USB 3.2 Gen 2",
            "price": 89.99,
            "tax": 13.50,
        },
    ]


@app.get("/items/{item_id}")
async def get_item(item_id: int):
    return {"item_id": item_id}


@app.post("/items/create")
async def create_item(item: Item):
    item_dict = item.model_dump()

    if item.tax is not None:
        item_dict.update({"price_with_tax": item.price + item.tax})

    return item_dict


def calculate_rank(xp: int) -> UserRank:
    if xp >= 10000:
        return UserRank.GYM_LEGEND
    elif xp >= 7000:
        return UserRank.SWOLE_PATROL
    elif xp >= 5000:
        return UserRank.BEAST_MODE
    elif xp >= 3500:
        return UserRank.GAINS_GOBLIN
    elif xp >= 2500:
        return UserRank.IRON_ADDICT
    elif xp >= 1500:
        return UserRank.GYM_RAT
    elif xp >= 900:
        return UserRank.GYM_REGULAR
    elif xp >= 500:
        return UserRank.WEEKEND_WARRIOR
    elif xp >= 200:
        return UserRank.GYM_NEWBIE
    else:
        return UserRank.COUCH_POTATO
