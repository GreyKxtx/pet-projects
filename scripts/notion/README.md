# notion (CompanyOS)

Скрипты на Python, которые разворачивают в Notion набор связанных баз — концепт «CompanyOS» (система управления бизнесом: HR, финансы, инструменты и т.д.).

Подробное описание концепции — в `README_CompanyOS.md` и `README_CompanyOS_V2.md`, проектные заметки — в папке `memory-bank/`.

## Запуск
```bash
pip install -r requirements.txt
cp .env.example .env   # NOTION_TOKEN и PARENT_PAGE_ID
python notiontemplate.py
```
