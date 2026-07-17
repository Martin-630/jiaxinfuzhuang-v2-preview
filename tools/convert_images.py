from pathlib import Path
import shutil

from PIL import Image, ImageOps


PROJECT = Path(__file__).resolve().parents[1]
ROOT = PROJECT.parent
ASSETS = PROJECT / "assets"


def save_webp(source: Path, target: Path, *, lossless: bool = False) -> None:
    target.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(source) as image:
        image = ImageOps.exif_transpose(image)
        if image.mode not in ("RGB", "RGBA"):
            image = image.convert("RGBA" if "transparency" in image.info else "RGB")
        image.save(
            target,
            "WEBP",
            lossless=lossless,
            quality=96,
            method=6,
        )


if ASSETS.exists():
    shutil.rmtree(ASSETS)

save_webp(ROOT / "logo.jpg", ASSETS / "brand" / "jiaxin-logo.webp", lossless=True)
with Image.open(ROOT / "logo.jpg") as logo:
    logo = ImageOps.exif_transpose(logo).convert("RGB")
    width, height = logo.size
    mark = logo.crop((int(width * 0.14), int(height * 0.08), int(width * 0.86), int(height * 0.70)))
    mark.save(ASSETS / "brand" / "jiaxin-mark.webp", "WEBP", lossless=True, quality=100, method=6)
save_webp(ROOT / "微信二维码.jpg", ASSETS / "contact" / "wechat-qr.webp", lossless=True)

factory_sources = {
    "hero-workshop.webp": "IMG_0397.PNG",
    "factory-panorama.webp": "72C92B7D-A998-4062-BD5C-BA04198637B8.PNG",
    "factory-production.webp": "FBE44E39-7F0C-49E2-BBE2-DFEC9B0F453A.PNG",
    "factory-equipment.webp": "BA025980-D53E-43B8-B1FD-7EFD69C757C7.PNG",
    "factory-warehouse.webp": "3472FC79-3E47-41D0-876D-8223112E7B79.PNG",
    "factory-packing.webp": "177178AA-74E1-447A-B4E5-74DA316BD42C.PNG",
    "factory-inventory.webp": "IMG_0396.PNG",
}
for target_name, source_name in factory_sources.items():
    save_webp(ROOT / "工厂环境" / source_name, ASSETS / "factory" / target_name)

product_sources = {
    "steel-hooks": {
        "overview": "产品图/钢排扣效果图/产品全貌图.PNG",
        "detail": "产品图/钢排扣效果图/扣件细节图.PNG",
        "sizes": "产品图/钢排扣效果图/多排数 多尺寸图.JPEG",
        "options": "产品图/钢排扣效果图/多颜色 多尺寸图.JPEG",
        "application": "产品图/钢排扣效果图/应用场景图.JPEG",
        "packaging": "产品图/钢排扣效果图/批量包装图.JPG",
    },
    "stainless-underwire": {
        "overview": "产品图/不锈钢钢圈/产品全貌图.PNG",
        "detail": "产品图/不锈钢钢圈/细节特写图.JPEG",
        "sizes": "产品图/不锈钢钢圈/多规格展示图.PNG",
        "options": "产品图/不锈钢钢圈/多颜色展示图.PNG",
        "application": "产品图/不锈钢钢圈/应用场景图.PNG",
        "packaging": "产品图/不锈钢钢圈/批量包装图.PNG",
    },
    "coated-underwire": {
        "overview": "产品图/包胶钢圈/产品全貌图.PNG",
        "detail": "产品图/包胶钢圈/细节特写图.PNG",
        "sizes": "产品图/包胶钢圈/多规格展示图.PNG",
        "options": "产品图/包胶钢圈/多颜色图.PNG",
        "application": "产品图/包胶钢圈/应用场景图.PNG",
        "packaging": "产品图/包胶钢圈/批量包装图.PNG",
    },
    "boning": {
        "overview": "产品图/胶骨/产品全貌图.png",
        "detail": "产品图/胶骨/产品细节图.png",
        "sizes": "产品图/胶骨/多规格展示图.png",
        "options": "产品图/胶骨/性能展示图.png",
        "application": "产品图/胶骨/应用场景图.png",
        "packaging": "产品图/胶骨/批量包装图.png",
    },
    "steel-strip": {
        "overview": "产品图/钢条/产品全貌图.PNG",
        "detail": "产品图/钢条/细节特写图.PNG",
        "sizes": "产品图/钢条/多规格展示图.PNG",
        "options": "产品图/钢条/多型号展示图.PNG",
        "application": "产品图/钢条/应用场景图.PNG",
        "packaging": "产品图/钢条/批量包装图.PNG",
    },
    "u-v-shaped-underwire": {
        "overview": "产品图/u:v形钢圈/产品全貌图.png",
        "detail": "产品图/u:v形钢圈/产品细节图.png",
        "sizes": "产品图/u:v形钢圈/多规格展示图.png",
        "options": "产品图/u:v形钢圈/多型号钢圈.png",
        "application": "产品图/u:v形钢圈/应用场景图.png",
        "packaging": "产品图/u:v形钢圈/打包包装图.png",
    },
    "w-shaped-underwire": {
        "overview": "产品图/w形状钢圈/产品全貌图.png",
        "detail": "产品图/w形状钢圈/产品细节图.png",
        "sizes": "产品图/w形状钢圈/多规格展示图.png",
        "application": "产品图/w形状钢圈/应用场景图.png",
        "packaging": "产品图/w形状钢圈/批量包装图.png",
    },
}

for slug, slots in product_sources.items():
    for slot, source_path in slots.items():
        save_webp(ROOT / source_path, ASSETS / "products" / slug / f"{slot}.webp")

eyelet_source = ROOT / "网站" / "assets" / "products" / "eyelet"
eyelet_sources = {
    "overview": "eyelet-overview.webp",
    "detail": "eyelet-detail.webp",
    "sizes": "eyelet-sizes.webp",
    "options": "eyelet-models.webp",
    "application": "eyelet-application.webp",
    "packaging": "eyelet-packaging.webp",
}
for slot, source_name in eyelet_sources.items():
    save_webp(eyelet_source / source_name, ASSETS / "products" / "eyelet" / f"{slot}.webp")

print(f"Created WebP assets in {ASSETS}")
