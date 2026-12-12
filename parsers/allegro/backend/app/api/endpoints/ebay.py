# app/api/endpoints/ebay.py

from typing import Optional, List
from fastapi import APIRouter, HTTPException, UploadFile, File, Form
from fastapi.responses import JSONResponse
from datetime import datetime
import logging
from app.db.database import (
    get_product_by_sku,
    update_product_listing_status,
    get_current_ebay_sku,  # Новая функция
    get_next_ebay_sku
)
from app.services.ebay_service import list_product_on_ebay

router = APIRouter()

@router.post("/list-on-ebay")
async def list_on_ebay(
        product_id: str = Form(...),
        ebaySKU: Optional[str] = Form(None),
        title: Optional[str] = Form(None),
        mpn: Optional[str] = Form(None),
        brand: Optional[str] = Form(None),
        price: Optional[str] = Form(None),
        stock: Optional[str] = Form(None),
        category: Optional[str] = Form(None),
        description: Optional[str] = Form(None),
        supplier: Optional[str] = Form(None),
        existingPhotos: Optional[List[str]] = Form(None),
        photoFiles: Optional[List[UploadFile]] = File(None),
        dry_run: Optional[bool] = Form(False)
):
    logging.info(f"[list-on-ebay] Received request to list product_sku: {product_id}, dry_run={dry_run}")
    logging.debug(f"[list-on-ebay] Form data: ebaySKU={ebaySKU}, title={title}, price={price}, stock={stock}")

    product = get_product_by_sku(product_id)
    if not product:
        logging.warning("Product not found")
        raise HTTPException(status_code=404, detail="Product not found")

    if product.get('Status', False) is True and not dry_run:
        logging.warning("Product already listed on eBay")
        raise HTTPException(status_code=400, detail="Product already listed on eBay")

    try:
        if ebaySKU:
            final_ebay_sku = ebaySKU
            logging.info(f"User provided eBay SKU = {final_ebay_sku}")
        else:
            if dry_run:
                # Для dry_run только получаем текущий SKU без инкремента
                final_ebay_sku = get_current_ebay_sku()
                logging.info(f"[Dry Run] Current eBay SKU (no increment) = {final_ebay_sku}")
            else:
                # Для реального листинга генерируем новый SKU с инкрементом
                final_ebay_sku = get_next_ebay_sku()
                logging.info(f"Generated eBay SKU = {final_ebay_sku}")

        if dry_run:
            logging.info(f"[list-on-ebay] Dry run mode, returning eBay SKU: {final_ebay_sku}")
            return JSONResponse(
                content={
                    "success": True,
                    "message": "eBay SKU generated successfully.",
                    "ebaySKU": final_ebay_sku
                },
                headers={
                    "Access-Control-Allow-Origin": "http://localhost:3000",
                    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
                    "Access-Control-Allow-Headers": "*"
                }
            )

        if title is not None:
            product["title"] = title
        if mpn is not None:
            product["numer_katalogowy_części"] = mpn
        if brand is not None:
            product["producent_części"] = brand
        if price is not None:
            product["price"] = price
        if stock is not None:
            product["quantity"] = int(stock) if stock.isdigit() else stock
        if category is not None:
            product["category"] = category
        if description is not None:
            product["description"] = description
        if supplier is not None:
            product["sellerName"] = supplier

        product["ebaySKU"] = final_ebay_sku

        logging.debug(f"[list-on-ebay] Updated product data: {product}")

        listing_info = list_product_on_ebay(product)
        if listing_info and 'ItemID' in listing_info and 'ListingURL' in listing_info:
            item_id = listing_info['ItemID']
            listing_url = listing_info['ListingURL']

            listed_at = datetime.utcnow()
            update_success = update_product_listing_status(product_id, True, listed_at)
            if not update_success:
                logging.error("Failed to update product status in database")
                raise HTTPException(
                    status_code=500,
                    detail="Failed to update product status in database"
                )

            logging.info(f"[list-on-ebay] Product listed successfully. eBay ItemID={item_id}, eBay SKU={final_ebay_sku}")
            return JSONResponse(
                content={
                    "success": True,
                    "message": "Product listed on eBay successfully.",
                    "ItemID": item_id,
                    "ListingURL": listing_url,
                    "ebaySKU": final_ebay_sku,
                },
                headers={
                    "Access-Control-Allow-Origin": "http://localhost:3000",
                    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
                    "Access-Control-Allow-Headers": "*"
                }
            )
        else:
            logging.error("[list-on-ebay] Failed to list product on eBay")
            raise HTTPException(status_code=500, detail="Failed to list product on eBay.")

    except HTTPException as he:
        raise he
    except Exception as e:
        logging.error(f"Error listing product on eBay: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")
