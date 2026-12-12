from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime


class Description(BaseModel):
    text: Optional[str] = None
    images: Optional[List[str]] = []


class ParseRequest(BaseModel):
    link: str


class Product(BaseModel):
    _id: Optional[str] = None
    session_id: Optional[str] = None
    dataType: Optional[str] = "product"

    # Поля для фотографий, цены, количества
    photos: Optional[List[str]] = []
    quantity: Optional[int] = None
    price: Optional[str] = None

    # Вложенное поле: description: { text, images }
    description: Optional[Description] = None

    condition: Optional[str] = None
    isSmart: Optional[bool] = None
    sellerName: Optional[str] = None
    sellerLink: Optional[str] = None
    productLink: Optional[str] = None

    stan: Optional[str] = None
    faktura: Optional[str] = None
    strona_zabudowy: Optional[str] = None
    typ_samochodu: Optional[str] = None

    numer_katalogowy_części: Optional[str] = Field(
        None, alias="numer_katalogowy_części"
    )

    producent_części: Optional[str] = None
    wersja: Optional[str] = None

    # Обязательные поля
    title: str
    category: str

    created_at: Optional[datetime] = None
    Status: Optional[bool] = None
    SKU: Optional[str] = None

    class Config:
        # В Pydantic v2 вместо allow_population_by_field_name
        populate_by_name = True

class Seller(BaseModel):
    sellerName: str
    sellerType: str
    sellerLink: str
    products: List[Product]


class StopParserRequest(BaseModel):
    session_id: str
