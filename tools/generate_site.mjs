import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const project = dirname(dirname(fileURLToPath(import.meta.url)));
const phone = "13425969730";
const email = "13425969730@163.com";
const address = "广东省佛山市南海区盐步青龙大道南1号之1号";
const mapUrl = "https://uri.amap.com/search?keyword=%E5%B9%BF%E4%B8%9C%E7%9C%81%E4%BD%9B%E5%B1%B1%E5%B8%82%E5%8D%97%E6%B5%B7%E5%8C%BA%E7%9B%90%E6%AD%A5%E9%9D%92%E9%BE%99%E5%A4%A7%E9%81%93%E5%8D%971%E5%8F%B7%E4%B9%8B1%E5%8F%B7";

const products = [
  {
    slug: "steel-hooks",
    name: "钢排扣",
    en: "Hook & Eye Tape",
    tagline: "稳定扣合，适配多排数与多尺寸定制",
    description: "适用于文胸、束身衣与塑身衣等产品的背部或腹部扣合，可根据排数、长度、颜色、间距和使用场景沟通定制。",
    material: "金属扣件、织带及配套面料",
    custom: "排数、尺寸、颜色、扣距、面料与包装",
    use: "文胸、束身衣、塑身衣、内衣结构扣合",
    labels: ["多排数", "多尺寸", "来样定制"],
  },
  {
    slug: "stainless-underwire",
    name: "不锈钢钢圈",
    en: "Stainless Underwire",
    tagline: "稳定承托，尺寸与弧度可按样沟通",
    description: "适用于文胸、内衣和塑身衣杯型支撑，支持尺寸、弧度、线径、端头处理与包装方式按样沟通。",
    material: "不锈钢",
    custom: "尺寸、弧度、线径、端头颜色与包装",
    use: "文胸、内衣杯型、塑身衣结构支撑",
    labels: ["不锈钢", "杯型支撑", "多规格"],
  },
  {
    slug: "coated-underwire",
    name: "包胶钢圈",
    en: "Coated Underwire",
    tagline: "表面包胶处理，兼顾支撑与触感",
    description: "适用于需要表面包胶处理的文胸钢圈与内衣结构辅料，支持颜色、尺寸、弧度和端头规格沟通。",
    material: "金属基材与表面包胶层",
    custom: "颜色、尺寸、弧度、线径、端头与包装",
    use: "文胸、无痕内衣、塑身衣结构支撑",
    labels: ["包胶处理", "多颜色", "按样定制"],
  },
  {
    slug: "boning",
    name: "胶骨",
    en: "Plastic Boning",
    tagline: "轻量支撑，可按软硬度与规格定制",
    description: "适用于内衣、束身衣和塑身衣支撑定位部位，可根据长度、宽度、颜色、软硬度和使用位置沟通。",
    material: "塑胶支撑材料",
    custom: "长度、宽度、颜色、软硬度、弧度与包装",
    use: "内衣、束身衣、塑身衣、服装结构支撑",
    labels: ["轻量支撑", "柔韧可选", "多规格"],
  },
  {
    slug: "steel-strip",
    name: "钢条",
    en: "Steel Boning",
    tagline: "结构支撑稳定，长度宽度可按需沟通",
    description: "适用于内衣、束身衣和塑身衣等结构支撑部位，可根据长度、宽度、厚度、形态和包装方式沟通。",
    material: "金属钢条",
    custom: "长度、宽度、厚度、型号、端头与包装",
    use: "束身衣、塑身衣、内衣及服装结构支撑",
    labels: ["稳定支撑", "多型号", "按需定制"],
  },
  {
    slug: "u-v-shaped-underwire",
    name: "U/V钢圈",
    en: "U / V Shaped Underwire",
    tagline: "适配特殊杯型与深 V 结构设计",
    description: "适用于特殊杯型文胸、聚拢型内衣、深 V 内衣与礼服内衬结构，可根据样品、型号、尺寸和弧度沟通。",
    material: "金属钢圈",
    custom: "型号、尺寸、弧度、线径、端头与包装",
    use: "深 V 内衣、聚拢文胸、礼服内衬、特殊杯型",
    labels: ["U/V 结构", "特殊杯型", "来样开发"],
  },
  {
    slug: "w-shaped-underwire",
    name: "W钢圈",
    en: "W Shaped Underwire",
    tagline: "连体式结构，适配聚拢与塑形需求",
    description: "适用于连体式文胸、聚拢型内衣和塑身内衣结构支撑，可根据样品、形状、尺寸、弧度与使用位置沟通。",
    material: "金属钢圈",
    custom: "形状、尺寸、弧度、线径、端头与包装",
    use: "连体文胸、聚拢内衣、塑身内衣结构支撑",
    labels: ["W 结构", "连体支撑", "按样定制"],
    noOptions: true,
  },
  {
    slug: "eyelet",
    name: "鸡眼",
    en: "Garment Eyelet",
    tagline: "金属孔眼配件，规格与表面效果可选",
    description: "适用于束身衣、服装与辅料连接部位，可根据孔径、外径、颜色、表面处理和配套使用要求沟通。",
    material: "金属材质",
    custom: "孔径、外径、颜色、表面处理与包装",
    use: "束身衣、服装、鞋帽及辅料连接装饰",
    labels: ["多规格", "表面可选", "批量供货"],
  },
];

const i18n = (zh) => zh;
const productBySlug = Object.fromEntries(products.map((product) => [product.slug, product]));

function header(prefix = "", active = "", languageHref = "en/index.html") {
  const nav = [
    ["home", `${prefix}index.html`, "首页", "Home"],
    ["products", `${prefix}index.html#products`, "产品中心", "Products"],
    ["factory", `${prefix}index.html#factory`, "工厂实力", "Factory"],
    ["about", `${prefix}about.html`, "关于我们", "About"],
    ["certifications", `${prefix}certifications.html`, "资质认证", "Certificates"],
    ["contact", `${prefix}contact.html`, "联系我们", "Contact"],
  ];
  return `<header class="site-header" data-header>
    <div class="header-inner">
      <a class="brand" href="${prefix}index.html" aria-label="嘉鑫服装辅料首页">
        <img src="${prefix}assets/brand/jiaxin-mark.webp" alt="嘉鑫服装辅料标志" width="52" height="52" fetchpriority="high">
        <span class="brand-copy"><strong>嘉鑫服装辅料</strong><small>内衣与服装结构辅料制造</small></span>
      </a>
      <button class="nav-toggle" type="button" aria-label="打开导航" aria-expanded="false" data-nav-toggle><span></span><span></span></button>
      <nav class="nav-links" aria-label="主要导航" data-nav>
        ${nav.map(([key, href, zh, en]) => `<a class="${active === key ? "is-active" : ""}" href="${href}">${i18n(zh, en)}</a>`).join("")}
      </nav>
      <div class="header-actions">
        <a class="language-switch" href="${languageHref}" aria-label="进入英文版">英文版</a>
        <a class="button button-small" href="${prefix}contact.html#inquiry">${i18n("获取报价", "Request Quote")}</a>
      </div>
    </div>
  </header>`;
}

function footer(prefix = "") {
  return `<footer class="site-footer">
    <div class="footer-main shell">
      <div class="footer-brand">
        <img src="${prefix}assets/brand/jiaxin-mark.webp" alt="嘉鑫服装辅料" width="66" height="66" loading="lazy">
        <div><strong>嘉鑫服装辅料有限公司</strong><p>专注内衣与服装结构辅料制造，为品牌、工厂与采购团队提供来样沟通、打样开发与批量供货支持。</p></div>
      </div>
      <div class="footer-column"><h2>${i18n("产品中心", "Products")}</h2>${products.slice(0, 5).map((p) => `<a href="${prefix}products/${p.slug}.html">${p.name}</a>`).join("")}</div>
      <div class="footer-column"><h2>${i18n("公司信息", "Company")}</h2><a href="${prefix}about.html">关于我们</a><a href="${prefix}index.html#factory">工厂实力</a><a href="${prefix}certifications.html">资质认证</a><a href="${prefix}contact.html">联系我们</a></div>
      <div class="footer-column footer-contact"><h2>${i18n("联系嘉鑫", "Contact")}</h2><a href="tel:${phone}">+86 ${phone}</a><a href="mailto:${email}">${email}</a><p>${address}</p></div>
    </div>
    <div class="footer-bottom shell"><span>© 2026 嘉鑫服装辅料有限公司</span><span>第二版预览 · 仅供本地验收</span></div>
  </footer>
  <nav class="mobile-contact-bar" aria-label="手机端联系入口"><a href="tel:${phone}">电话咨询</a><a href="${prefix}contact.html#wechat">微信二维码</a><a href="${mapUrl}" target="_blank" rel="noreferrer">高德导航</a></nav>
  <div class="image-viewer" hidden data-image-viewer role="dialog" aria-modal="true" aria-label="图片查看器"><button type="button" class="viewer-backdrop" data-viewer-close aria-label="关闭图片"></button><div class="viewer-panel"><button type="button" class="viewer-close" data-viewer-close aria-label="关闭图片">×</button><div class="viewer-stage" data-viewer-stage><img data-viewer-image alt=""></div><p data-viewer-caption></p></div></div>`;
}

function page({ title, description, canonical, body, prefix = "", active = "", schema, languageHref = "en/index.html" }) {
  const englishPath = languageHref.replace(/^(\.\.\/)+/, "").replace(/^en\/index\.html$/, "en/");
  const englishCanonical = `https://jiaxinfuzhuang.com/${englishPath}`;
  const schemaJson = JSON.stringify(schema ?? {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "嘉鑫服装辅料有限公司",
    url: "https://jiaxinfuzhuang.com/",
    telephone: phone,
    email,
    address: { "@type": "PostalAddress", streetAddress: address, addressLocality: "佛山市", addressRegion: "广东省", addressCountry: "CN" },
    description,
  }, null, 2);
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="zh-CN" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${englishCanonical}">
  <meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${canonical}">
  <link rel="icon" type="image/webp" href="${prefix}assets/brand/jiaxin-logo.webp">
  <link rel="stylesheet" href="${prefix}styles.css?v=2.1.1">
  <script type="application/ld+json">${schemaJson}</script>
  <script src="${prefix}script.js?v=2.1.1" defer></script>
</head>
<body>${header(prefix, active, languageHref)}${body}${footer(prefix)}</body>
</html>`;
}

const sectionHeading = (eyebrow, title, copy = "") => `<div class="section-heading"><div><p class="eyebrow">${eyebrow}</p><h2>${title}</h2></div>${copy ? `<p>${copy}</p>` : ""}</div>`;

function homePage() {
  const productCards = products.map((p, index) => `<a class="product-card reveal" href="products/${p.slug}.html"><div class="product-image"><img src="assets/products/${p.slug}/overview.webp" alt="${p.name}产品全貌" loading="lazy" decoding="async"><span>${String(index + 1).padStart(2, "0")}</span></div><div class="product-card-copy"><p>产品系列 ${String(index + 1).padStart(2, "0")}</p><h3>${p.name}</h3><span>${p.tagline}</span></div><b aria-hidden="true">↗</b></a>`).join("");
  const body = `<main>
    <section class="hero" id="top">
      <img class="hero-media" src="assets/factory/hero-workshop.webp" alt="嘉鑫服装辅料真实生产车间" fetchpriority="high" decoding="async">
      <div class="hero-shade"></div>
      <div class="hero-content shell">
        <p class="hero-company-name">嘉鑫服装辅料有限公司</p>
        <p class="hero-kicker">专业内衣与服装结构辅料制造商</p>
        <h1>精密辅料制造，\n服务现代服装工业</h1>
        <p class="hero-lead">15 年行业经验，专注钢圈、钢排扣、胶骨、钢条及结构辅料制造。以真实生产能力支持来样开发、规格定制与稳定交付。</p>
        <div class="hero-actions"><a class="button" href="#products">${i18n("探索产品", "Explore Products")}</a><a class="button button-ghost" href="contact.html#inquiry">${i18n("提交询价", "Send Inquiry")}</a></div>
        <div class="hero-cert"><span>规范生产流程</span><span>来样开发 · 按需定制</span><span>中国 · 佛山</span></div>
      </div>
    </section>
    <section class="stats shell" aria-label="企业数据">
      <article><strong>15</strong><span>年</span><p>行业经验</p></article><article><strong>50+</strong><span>名</span><p>专业团队</p></article><article><strong>50+</strong><span>台</span><p>生产设备</p></article><article><strong>1000㎡</strong><span>厂房</span><p>生产车间</p></article>
    </section>
    <section class="section section-tint" id="products"><div class="shell">${sectionHeading("产品中心", "核心产品系列", "面向内衣、塑身衣、服装结构与辅料采购场景，提供八大产品系列。")}
      <div class="product-grid">${productCards}</div></div>
    </section>
    <section class="section" id="applications"><div class="shell">${sectionHeading("应用领域", "产品应用", "覆盖文胸、塑身衣、礼服内衬与服装结构支撑等多种使用场景。")}
      <div class="application-grid"><article><img src="assets/products/stainless-underwire/application.webp" alt="文胸钢圈应用" loading="lazy"><div><span>01</span><h3>文胸与内衣</h3><p>杯型支撑、结构定型与扣合系统。</p></div></article><article><img src="assets/products/boning/application.webp" alt="塑身衣胶骨应用" loading="lazy"><div><span>02</span><h3>塑身与束身</h3><p>纵向支撑、结构稳定与穿着塑形。</p></div></article><article><img src="assets/products/u-v-shaped-underwire/application.webp" alt="U/V钢圈应用" loading="lazy"><div><span>03</span><h3>特殊杯型</h3><p>深 V、聚拢与礼服内衬结构开发。</p></div></article><article><img src="assets/products/eyelet/application.webp" alt="鸡眼应用" loading="lazy"><div><span>04</span><h3>服装与配件</h3><p>连接、穿绳、装饰与功能性孔眼。</p></div></article></div></div>
    </section>
    <section class="section shell" id="factory">${sectionHeading("工厂实力", "工厂实力 · 真实生产现场", "六张实拍图片呈现工厂、生产、设备、仓库、包装与库存。")}
      <div class="factory-layout">
        <figure class="factory-wide reveal"><img src="assets/factory/factory-panorama.webp" alt="嘉鑫服装辅料工厂全景" loading="lazy"><figcaption><span>工厂</span><strong>1000㎡ 生产车间</strong><p>宽敞明亮的生产空间，按工序组织设备与作业区域。</p></figcaption></figure>
        <div class="factory-split"><figure class="factory-card reveal"><img src="assets/factory/factory-production.webp" alt="多工位生产现场" loading="lazy"><figcaption><span>生产</span><strong>多工位生产制造</strong></figcaption></figure><figure class="factory-card reveal"><img src="assets/factory/factory-equipment.webp" alt="生产设备与员工" loading="lazy"><figcaption><span>设备</span><strong>专业生产设备</strong></figcaption></figure></div>
        <div class="factory-trio"><figure class="factory-card reveal"><img src="assets/factory/factory-warehouse.webp" alt="原料仓储区域" loading="lazy"><figcaption><span>仓库</span><strong>原料分类储存</strong></figcaption></figure><figure class="factory-card reveal"><img src="assets/factory/factory-packing.webp" alt="生产与装箱区域" loading="lazy"><figcaption><span>包装</span><strong>订单包装准备</strong></figcaption></figure><figure class="factory-card reveal"><img src="assets/factory/factory-inventory.webp" alt="包装库存实拍" loading="lazy"><figcaption><span>库存</span><strong>成品待发区域</strong></figcaption></figure></div>
      </div><div class="section-action"><a class="text-link" href="about.html">${i18n("了解公司与工厂", "Discover Our Factory")} <span>→</span></a></div>
    </section>
    <section class="section section-tint" id="advantages"><div class="shell">${sectionHeading("制造优势", "从需求到量产的可靠制造伙伴", "以清晰沟通、真实设备和稳定流程，为服装品牌与生产企业提供可验证的辅料制造能力。")}
      <div class="advantage-grid"><article class="feature-card reveal"><span>01</span><h3>真实工厂</h3><p>真实车间、真实设备与真实生产团队，支持到厂沟通。</p></article><article class="feature-card reveal"><span>02</span><h3>定制开发</h3><p>可依据样品、图片、规格图与使用位置共同确认方案。</p></article><article class="feature-card reveal"><span>03</span><h3>稳定生产</h3><p>从原料、生产、检验到包装，建立清晰的批量生产路径。</p></article><article class="feature-card reveal"><span>04</span><h3>直接沟通</h3><p>制造端直接对接产品规格、打样、交期与包装需求。</p></article></div></div>
    </section>
    <section class="section process-section" id="process"><div class="shell">${sectionHeading("定制流程", "五步定制流程", "把复杂需求拆成明确节点，让每一次打样与量产更可控。")}
      <div class="process-grid"><article><span>01</span><h3>需求确认</h3><p>提供样品、图片、规格与使用场景。</p></article><article><span>02</span><h3>方案沟通</h3><p>确认材料、结构、尺寸、颜色与包装。</p></article><article><span>03</span><h3>样品开发</h3><p>按确认信息准备样品并核对细节。</p></article><article><span>04</span><h3>批量生产</h3><p>确定数量与交期后进入生产流程。</p></article><article><span>05</span><h3>检验交付</h3><p>检验、包装并按约定方式安排发货。</p></article></div></div>
    </section>
    <section class="section shell" id="why"><div class="why-panel"><div class="why-copy"><p class="eyebrow">为什么选择嘉鑫</p><h2>不仅提供产品，<br>更提供可持续的制造配合</h2><p>我们相信长期合作来自透明、稳定与对细节的尊重。每项承诺都回到真实的人员、设备和流程。</p><a class="button button-light" href="contact.html#inquiry">开始沟通</a></div><div class="why-points"><article><span>01</span><div><h3>15 年行业积累</h3><p>熟悉内衣与服装结构辅料的常见开发和采购需求。</p></div></article><article><span>02</span><div><h3>制造端直接对接</h3><p>减少信息转述，让规格、样品和交期沟通更清晰。</p></div></article><article><span>03</span><div><h3>灵活定制支持</h3><p>支持按样品、图片、规格图与具体应用位置沟通。</p></div></article><article><span>04</span><div><h3>质量与交付协同</h3><p>从生产前确认到出货检验，保持关键节点可追踪。</p></div></article></div></div></section>
    <section class="section shell" id="quality">${sectionHeading("质量管理", "质量控制", "以过程确认减少偏差，以出货检验保障批次稳定。")}
      <div class="quality-grid"><div class="quality-steps"><article><span>01</span><h3>原料确认</h3><p>依据产品要求核对材料、颜色与关键规格。</p></article><article><span>02</span><h3>首件核对</h3><p>生产前对尺寸、结构与外观进行样件确认。</p></article><article><span>03</span><h3>过程抽检</h3><p>在生产过程中检查重点尺寸与外观一致性。</p></article><article><span>04</span><h3>包装复核</h3><p>出货前核对数量、标识、包装和订单信息。</p></article></div><a class="certificate-callout" href="certifications.html"><small>资质认证</small><h3>真实资质展示区</h3><p>资质图片将使用企业真实资料统一整理。目前模块已预留，不展示任何人工生成证书。</p><span>查看资质模块 →</span></a></div>
    </section>
    <section class="section contact-cta"><div class="shell cn-contact-cta"><div class="cn-contact-copy"><p class="eyebrow">开始沟通</p><h2>告诉我们您的样品、规格或应用需求</h2><p>上传产品图片或规格图，我们将基于实际需求沟通产品方案。</p><div class="hero-actions"><a class="button button-light" href="contact.html#inquiry">提交询价</a><a class="text-link light" href="tel:${phone}">${phone}</a></div></div><div class="cn-contact-tools"><article class="cn-wechat-card"><img src="assets/contact/wechat-qr.webp" alt="嘉鑫微信二维码" loading="lazy"><div><span>微信咨询</span><strong>扫码发送样品图</strong><p>微信号：${phone}</p></div></article><a class="cn-map-card" href="${mapUrl}" target="_blank" rel="noreferrer"><span class="map-pin">嘉鑫</span><div><small>广东佛山</small><strong>打开高德地图导航</strong><p>${address}</p></div></a></div></div></section>
  </main>`;
  return page({ title: "嘉鑫服装辅料有限公司 | 内衣与服装结构辅料制造工厂", description: "嘉鑫服装辅料有限公司位于广东佛山，拥有15年行业经验、50+员工、50+生产设备和1000㎡生产车间，主营钢排扣、不锈钢钢圈、包胶钢圈、胶骨、钢条、U/V钢圈、W钢圈与鸡眼。", canonical: "https://jiaxinfuzhuang.com/", body, active: "home", languageHref: "en/index.html" });
}

function aboutPage() {
  const body = `<main><section class="page-hero"><div class="shell"><p class="eyebrow">关于嘉鑫</p><h1>以真实制造能力，<br>连接产品创意与稳定交付</h1><p>嘉鑫服装辅料有限公司专注内衣与服装结构辅料制造，持续服务品牌、工厂、采购团队与产品开发人员。</p></div><img src="assets/factory/factory-panorama.webp" alt="嘉鑫服装辅料生产工厂" fetchpriority="high"></section>
    <section class="section shell about-intro"><div>${sectionHeading("公司介绍", "关于嘉鑫", "")}</div><div class="about-copy"><p>嘉鑫服装辅料有限公司位于广东省佛山市南海区盐步，围绕钢圈、钢排扣、胶骨、钢条与相关结构辅料开展生产制造。</p><p>我们坚持以真实样品、明确规格和实际应用为沟通基础，支持来样开发、规格定制和批量供货。15 年行业积累让团队能够更快理解不同内衣与服装结构对支撑、扣合和稳定性的要求。</p></div></section>
    <section class="section section-tint"><div class="shell"><div class="capacity-band"><article><strong>15</strong><span>年行业经验</span></article><article><strong>50+</strong><span>名专业员工</span></article><article><strong>50+</strong><span>台生产设备</span></article><article><strong>1000㎡</strong><span>生产车间</span></article></div></div></section>
    <section class="section shell">${sectionHeading("工厂介绍", "生产能力", "从原料储存、设备生产到包装库存，真实空间对应清晰流程。")}
      <div class="about-factory"><figure><img src="assets/factory/factory-production.webp" alt="嘉鑫生产车间" loading="lazy"><figcaption>生产现场 · 多工位生产组织</figcaption></figure><div><article><span>01</span><h3>设备配置</h3><p>50+ 生产设备覆盖核心辅料的生产与加工环节。</p></article><article><span>02</span><h3>团队协作</h3><p>50+ 员工分布于生产、检验、包装与业务沟通岗位。</p></article><article><span>03</span><h3>批量供货</h3><p>依据订单规格与交期安排生产、复核和包装。</p></article></div></div>
    </section>
    <section class="section timeline-section"><div class="shell">${sectionHeading("发展历程", "发展历程", "以制造经验、设备能力与产品范围的持续积累，服务更稳定的合作。")}
      <div class="timeline"><article><strong>2011</strong><h3>扎根行业</h3><p>进入内衣与服装辅料制造领域，积累产品与工艺经验。</p></article><article><strong>2016</strong><h3>能力扩展</h3><p>持续增加设备与生产人员，完善主要产品线。</p></article><article><strong>2021</strong><h3>流程升级</h3><p>强化样品沟通、生产确认、过程检查与包装复核。</p></article><article><strong>2026</strong><h3>面向更多合作</h3><p>以更清晰的产品表达和国际化沟通服务品牌与采购团队。</p></article></div></div></section>
    <section class="section shell">${sectionHeading("企业优势", "企业优势", "真实、直接、灵活、稳定，是嘉鑫与客户长期合作的基础。")}<div class="advantage-grid"><article class="feature-card"><span>01</span><h3>真实工厂</h3><p>生产、仓储与包装场景均来自真实现场。</p></article><article class="feature-card"><span>02</span><h3>制造直连</h3><p>业务需求直接进入样品与生产沟通。</p></article><article class="feature-card"><span>03</span><h3>定制协作</h3><p>围绕样品、尺寸、颜色和应用场景共同确认。</p></article><article class="feature-card"><span>04</span><h3>稳定交付</h3><p>用清晰节点管理生产、检验与包装。</p></article></div></section>
    <section class="section section-tint"><div class="shell">${sectionHeading("工厂与团队", "工厂与团队", "我们的团队工作在真实设备与生产流程中。")}
      <div class="team-gallery"><figure><img src="assets/factory/factory-equipment.webp" alt="生产团队与设备" loading="lazy"><figcaption><span>生产团队</span><strong>专注每一道生产细节</strong></figcaption></figure><figure><img src="assets/factory/factory-packing.webp" alt="生产与包装团队" loading="lazy"><figcaption><span>生产运营</span><strong>从生产现场到订单准备</strong></figcaption></figure></div></div></section>
  </main>`;
  return page({ title: "关于我们 | 嘉鑫服装辅料有限公司", description: "了解嘉鑫服装辅料有限公司的公司介绍、工厂能力、发展历程、生产团队与企业优势。", canonical: "https://jiaxinfuzhuang.com/about.html", body, active: "about", languageHref: "en/about.html" });
}

function inquiryForm(prefix = "") {
  return `<form class="inquiry-form" data-preview-form enctype="multipart/form-data"><div class="form-heading"><p class="eyebrow">发送需求</p><h2>发送询价</h2><p>请填写基本需求并上传参考图片。第二版预览阶段表单不会实际发送。</p></div><div class="form-grid"><label><span>姓名 *</span><input name="name" required autocomplete="name" placeholder="您的姓名"></label><label><span>公司名称</span><input name="company" autocomplete="organization" placeholder="公司名称"></label><label><span>国家或地区 *</span><input name="country" required autocomplete="country-name" placeholder="国家或地区"></label><label><span>邮箱 *</span><input type="email" name="email" required autocomplete="email" placeholder="您的邮箱地址"></label><label><span>国际通讯号码</span><input name="whatsapp" autocomplete="tel" placeholder="国家代码与号码"></label><label><span>联系电话</span><input type="tel" name="phone" autocomplete="tel" placeholder="联系电话"></label><label class="form-full"><span>产品类型</span><select name="product"><option value="">请选择产品</option>${products.map((p) => `<option>${p.name}</option>`).join("")}</select></label><label class="form-full"><span>需求说明 *</span><textarea name="message" required rows="6" placeholder="请说明产品、规格、颜色、数量、应用位置与交期需求"></textarea></label><label class="upload-field"><span>上传产品图片</span><input type="file" name="product-image" accept="image/*" multiple><small>支持常见图片格式</small></label><label class="upload-field"><span>上传规格图</span><input type="file" name="spec-image" accept="image/*,.pdf" multiple><small>支持图片或文档</small></label></div><label class="privacy-check"><input type="checkbox" required><span>我同意嘉鑫仅将以上信息用于本次需求沟通。</span></label><button class="button form-submit" type="submit">提交询价</button><p class="form-status" role="status" data-form-status></p></form>`;
}

function contactPage() {
  const body = `<main><section class="compact-hero"><div class="shell"><p class="eyebrow">联系嘉鑫</p><h1>联系嘉鑫</h1><p>发送样品、规格与应用需求，直接与制造团队沟通。</p></div></section><section class="section shell contact-layout"><div class="contact-information"><div><p class="eyebrow">直接联系</p><h2>期待与您建立长期、清晰的合作沟通</h2><p>无论您已有样品、规格图，还是只有初步产品想法，都可以先与我们联系。</p></div><div class="contact-list"><article><span>联系电话</span><a href="tel:${phone}">${phone}</a><p>工作日 08:30–18:00</p></article><article id="wechat"><span>微信咨询</span><strong>${phone}</strong><div class="qr-row"><img src="assets/contact/wechat-qr.webp" alt="嘉鑫微信二维码" loading="lazy"><p>扫码添加微信<br>发送样品图与规格</p></div></article><article><span>联系邮箱</span><a href="mailto:${email}">${email}</a></article><article><span>公司地址</span><strong>${address}</strong></article></div><a class="map-card" href="${mapUrl}" target="_blank" rel="noreferrer"><div class="map-grid"></div><span class="map-pin">嘉鑫</span><div><small>广东佛山</small><strong>查看高德地图导航</strong><p>${address}</p></div></a></div><div id="inquiry">${inquiryForm()}</div></section></main>`;
  return page({ title: "联系我们 | 嘉鑫服装辅料有限公司", description: `联系嘉鑫服装辅料有限公司，电话及微信${phone}，支持上传产品图片、规格图并提交国家、邮箱、国际通讯号码与需求说明。`, canonical: "https://jiaxinfuzhuang.com/contact.html", body, active: "contact", languageHref: "en/contact.html" });
}

function certificationsPage() {
  const body = `<main><section class="compact-hero"><div class="shell"><p class="eyebrow">资质认证</p><h1>资质认证</h1><p>企业真实资质与合规资料展示区域。</p></div></section><section class="section shell certification-intro">${sectionHeading("真实资料", "坚持真实资料展示", "所有证书与资质仅使用企业真实文件，不使用人工生成或未经确认的替代图片。")}
      <div class="certification-empty"><div class="certificate-mark">嘉鑫</div><p class="eyebrow">资料准备中</p><h2>真实证书图片待导入</h2><p>当前本机未找到“资质认证”文件夹中的证书图片，因此第二版预览仅保留标准化展示模块。后续收到真实资料后，将统一转换为网页图片格式，并在预览阶段按要求进行高斯模糊处理。</p><a class="text-link" href="contact.html">联系嘉鑫 <span>→</span></a></div>
      <div class="certificate-process"><article><span>01</span><h3>真实资料</h3><p>仅接收企业持有的证书与资质扫描件。</p></article><article><span>02</span><h3>隐私处理</h3><p>预览阶段对敏感内容进行统一模糊展示。</p></article><article><span>03</span><h3>统一排版</h3><p>采用国际制造企业常见的证书编号与分类布局。</p></article></div>
    </section></main>`;
  return page({ title: "资质认证 | 嘉鑫服装辅料有限公司", description: "嘉鑫服装辅料有限公司真实资质认证展示模块，预览版不使用任何人工生成的假证书。", canonical: "https://jiaxinfuzhuang.com/certifications.html", body, active: "certifications", languageHref: "en/certifications.html" });
}

function productPage(product, index) {
  const slots = [
    ["overview", "产品全貌", "Overview"], ["detail", "细节特写", "Detail"], ["sizes", "规格展示", "Sizes"],
    ...(product.noOptions ? [] : [["options", "型号 / 颜色", "Options"]]),
    ["application", "应用领域", "Application"], ["packaging", "包装展示", "Packaging"],
  ];
  const recommendations = [products[(index + 1) % products.length], products[(index + 2) % products.length], products[(index + 3) % products.length]];
  const gallery = slots.map(([slot, zh], slotIndex) => `<button class="product-thumb ${slotIndex === 0 ? "is-active" : ""}" type="button" data-gallery-thumb data-src="../assets/products/${product.slug}/${slot}.webp" data-alt="${product.name}${zh}"><img src="../assets/products/${product.slug}/${slot}.webp" alt="${product.name}${zh}" loading="lazy"><span>${zh}</span></button>`).join("");
  const schema = { "@context": "https://schema.org", "@type": "Product", name: `${product.name} / ${product.en}`, description: product.description, image: `https://jiaxinfuzhuang.com/assets/products/${product.slug}/overview.webp`, brand: { "@type": "Brand", name: "嘉鑫服装辅料" }, manufacturer: { "@type": "Organization", name: "嘉鑫服装辅料有限公司", telephone: phone }, category: "服装辅料" };
  const body = `<main><section class="product-hero shell"><nav class="breadcrumb" aria-label="面包屑"><a href="../index.html">首页</a><span>/</span><a href="../index.html#products">产品中心</a><span>/</span><b>${product.name}</b></nav><div class="product-overview"><div class="product-gallery"><button class="product-main-image image-viewer-trigger" type="button" data-viewer-src="../assets/products/${product.slug}/overview.webp" data-viewer-alt="${product.name}产品全貌"><img src="../assets/products/${product.slug}/overview.webp" alt="${product.name}产品全貌" fetchpriority="high" data-gallery-main></button><div class="product-thumbs">${gallery}</div></div><div class="product-summary"><p class="eyebrow">产品系列</p><h1>${product.name}</h1><h2>${product.tagline}</h2><p>${product.description}</p><div class="product-tags">${product.labels.map((label) => `<span>${label}</span>`).join("")}</div><dl class="quick-spec"><div><dt>主要材料</dt><dd>${product.material}</dd></div><div><dt>定制内容</dt><dd>${product.custom}</dd></div><div><dt>供货方式</dt><dd>样品开发 · 批量生产</dd></div></dl><div class="hero-actions"><a class="button" href="#product-inquiry">询价此产品</a><a class="button button-outline" href="tel:${phone}">电话咨询</a></div><p class="summary-note">响应时间：工作时间内尽快回复 · 电话 / 微信 ${phone}</p></div></div></section>
    <nav class="product-subnav"><div class="shell"><a href="#details">产品详情</a><a href="#specifications">规格参数</a><a href="#applications">应用领域</a><a href="#packaging">包装展示</a><a href="#related">相关推荐</a><a href="#product-inquiry">询价</a></div></nav>
    <section class="section shell" id="details">${sectionHeading("产品详情", `${product.name}产品详情`, "真实产品图片对应全貌、细节、规格、应用与包装，便于采购与开发团队快速了解。")}
      <div class="detail-media-grid"><figure><img class="image-viewer-trigger" src="../assets/products/${product.slug}/detail.webp" alt="${product.name}细节特写" loading="lazy" tabindex="0"><figcaption><span>细节图片</span><strong>细节特写</strong><p>查看结构、表面与关键部位表现。</p></figcaption></figure><figure><img class="image-viewer-trigger" src="../assets/products/${product.slug}/sizes.webp" alt="${product.name}规格展示" loading="lazy" tabindex="0"><figcaption><span>规格信息</span><strong>规格展示</strong><p>具体尺寸与型号以样品和订单确认信息为准。</p></figcaption></figure></div>
    </section>
    <section class="section section-tint" id="specifications"><div class="shell">${sectionHeading("规格信息", "规格参数", "以下为产品沟通维度，实际规格以样品、图纸与双方确认信息为准。")}
      <div class="spec-layout"><table class="spec-table"><tbody><tr><th>产品名称</th><td>${product.name}</td></tr><tr><th>主要材料</th><td>${product.material}</td></tr><tr><th>可定制内容</th><td>${product.custom}</td></tr><tr><th>应用领域</th><td>${product.use}</td></tr><tr><th>打样方式</th><td>支持样品、图片、规格图与使用位置沟通</td></tr><tr><th>包装方式</th><td>依据产品规格、数量与客户要求沟通</td></tr></tbody></table><div class="spec-note"><span>来样开发 · 按需定制</span><h3>没有完整规格也可以先沟通</h3><p>您可以发送现有样品、手机照片或应用位置，我们将协助梳理需要确认的尺寸、材料与结构信息。</p><a href="#product-inquiry">发送需求 →</a></div></div></div>
    </section>
    <section class="section shell" id="applications">${sectionHeading("应用场景", "应用领域", product.use)}<div class="application-feature"><img class="image-viewer-trigger" src="../assets/products/${product.slug}/application.webp" alt="${product.name}应用领域" loading="lazy" tabindex="0"><div><p class="eyebrow">应用支持</p><h3>围绕实际产品结构确认辅料方案</h3><p>${product.description}</p><ul><li>提供应用位置或成品图片</li><li>说明目标支撑、扣合或装饰效果</li><li>确认尺寸、颜色、数量与交期</li></ul></div></div></section>
    <section class="section packaging-section" id="packaging"><div class="shell"><div><p class="eyebrow">包装与交付</p><h2>包装展示</h2><p>根据产品形态、规格、数量与运输方式沟通包装方案，出货前复核数量与订单信息。</p></div><img class="image-viewer-trigger" src="../assets/products/${product.slug}/packaging.webp" alt="${product.name}批量包装展示" loading="lazy" tabindex="0"></div></section>
    <section class="section shell" id="related">${sectionHeading("相关产品", "相关推荐", "探索适用于相近结构与产品开发场景的辅料系列。")}
      <div class="related-grid">${recommendations.map((p) => `<a href="${p.slug}.html"><img src="../assets/products/${p.slug}/overview.webp" alt="${p.name}" loading="lazy"><div><small>相关产品</small><h3>${p.name}</h3><span>查看产品 →</span></div></a>`).join("")}</div>
    </section>
    <section class="section product-inquiry-section" id="product-inquiry"><div class="shell"><div class="inquiry-context"><p class="eyebrow">产品询价</p><h2>咨询${product.name}规格与报价</h2><p>建议提供样品图、尺寸图、数量、颜色、应用位置与期望交期，以便更高效地确认需求。</p><div class="context-product"><img src="../assets/products/${product.slug}/overview.webp" alt="${product.name}" loading="lazy"><div><strong>${product.name}</strong><span>嘉鑫服装辅料</span></div></div><div class="product-cn-tools"><div><img src="../assets/contact/wechat-qr.webp" alt="嘉鑫微信二维码" loading="lazy"><p>扫码添加微信<br>发送样品图与规格</p></div><a href="${mapUrl}" target="_blank" rel="noreferrer">高德地图导航 →</a></div></div>${inquiryForm("../")}</div></section>
  </main>`;
  return page({ title: `${product.name}定制 | 嘉鑫服装辅料有限公司`, description: `${product.description}嘉鑫服装辅料有限公司支持来样开发、规格沟通与批量供货。`, canonical: `https://jiaxinfuzhuang.com/products/${product.slug}.html`, body, prefix: "../", active: "products", schema, languageHref: `../en/products/${product.slug}.html` });
}

function notFoundPage() {
  const body = `<main><section class="not-found shell"><span>404</span><p class="eyebrow">页面未找到</p><h1>没有找到这个页面</h1><p>页面可能已经移动。您可以返回首页、查看产品或直接联系我们。</p><div class="hero-actions"><a class="button" href="index.html">返回首页</a><a class="button button-outline" href="contact.html">联系我们</a></div></section></main>`;
  return page({ title: "页面未找到 | 嘉鑫服装辅料有限公司", description: "您访问的页面不存在，请返回嘉鑫服装辅料有限公司官网首页或联系我们。", canonical: "https://jiaxinfuzhuang.com/404.html", body });
}

writeFileSync(join(project, "index.html"), homePage());
writeFileSync(join(project, "about.html"), aboutPage());
writeFileSync(join(project, "contact.html"), contactPage());
writeFileSync(join(project, "certifications.html"), certificationsPage());
writeFileSync(join(project, "404.html"), notFoundPage());
products.forEach((product, index) => writeFileSync(join(project, "products", `${product.slug}.html`), productPage(product, index)));

const sitemapPages = ["", "about.html", "contact.html", "certifications.html", ...products.map((p) => `products/${p.slug}.html`)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPages.map((path, index) => `  <url><loc>https://jiaxinfuzhuang.com/${path}</loc><lastmod>2026-07-16</lastmod><changefreq>${index === 0 ? "weekly" : "monthly"}</changefreq><priority>${index === 0 ? "1.0" : "0.8"}</priority></url>`).join("\n")}\n</urlset>\n`;
writeFileSync(join(project, "sitemap.xml"), sitemap);
writeFileSync(join(project, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: https://jiaxinfuzhuang.com/sitemap.xml\n");
console.log(`Generated ${sitemapPages.length + 1} HTML pages and SEO files.`);
