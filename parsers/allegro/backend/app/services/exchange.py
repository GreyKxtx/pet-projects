import re

def parse_price(price_str: str) -> float:
    """
    Парсит строку вида '219.22 zł' или '18,99', убирая нечисловые символы
    и приводя к float (разделитель — точка).
    """
    cleaned = re.sub(r'[^\d.,]', '', price_str)  # убрать всё, кроме цифр, точки и запятой
    cleaned = cleaned.replace(',', '.')          # заменить запятую на точку
    return float(cleaned)

def calculate_recommended_price_pln(c_pln: float, markup=3.045, ebay_fee=0.25) -> float:
    """
    Возвращает итоговую (рекомендованную) розничную цену в PLN.
    Формула: SellingPricePLN = (C_PLN * Markup) / (1 - eBayFee)

    Здесь:
      - C_PLN   : себестоимость в злотых (товар + доставка)
      - Markup  : коэффициент наценки
      - eBayFee : доля комиссии eBay (0.25 = 25%)
    """
    return (c_pln * markup) / (1 - ebay_fee)

if __name__ == "__main__":
    # Пример исходных данных
    price_str = "219.22 zł"   # Цена товара в злотых
    shipping_str = "18.99"    # Доставка в злотых

    # 1) Парсим, получаем float
    item_price_pln = parse_price(price_str)       # 219.22
    shipping_price_pln = parse_price(shipping_str) # 18.99

    # 2) Считаем итоговую себестоимость (товар + доставка)
    c_pln = item_price_pln + shipping_price_pln    # 219.22 + 18.99 = 238.21

    # 3) Вызываем функцию, которая вернёт рекомендуемую цену (в PLN)
    recommended_pln = calculate_recommended_price_pln(c_pln)

    print(f"Себестоимость в PLN (товар + доставка): {c_pln:.2f}")
    print(f"Рекомендуемая цена для продажи (PLN):   {recommended_pln:.2f}")
