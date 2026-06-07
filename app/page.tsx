import Image from "next/image";
import { BookingForm } from "./components/BookingForm";

const services = [
  {
    title: "精致手工洗车",
    copy: "预洗软化泥沙，泡沫覆盖后分区手洗，门边、油箱盖、轮眉细节同步清洁。",
    tag: "日常推荐",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 14h16M6 14l1.7-5.2A3 3 0 0 1 10.55 7h2.9a3 3 0 0 1 2.85 1.8L18 14M7 18h.01M17 18h.01M5 14v5h14v-5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "漆面护理镀膜",
    copy: "去除轻微氧化层，提升漆面滑度与拨水表现，让车身更容易保持干净。",
    tag: "光泽提升",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3 5 6v5c0 4.6 3 8.8 7 10 4-1.2 7-5.4 7-10V6l-7-3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "内饰深度清洁",
    copy: "座椅、地毯、空调出风口和储物格清洁除味，适合换季、长途后和家庭用车。",
    tag: "除味除尘",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 11a8 8 0 1 1 16 0v8H4v-8Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 19v-6a4 4 0 0 1 8 0v6M9 6.5 7 4M15 6.5 17 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "玻璃镀膜雨敌",
    copy: "前挡与侧窗疏水处理，雨天视野更清晰，高速水珠更易滑落。",
    tag: "雨季安心",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 21s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
];

const steps = [
  ["01", "车况检查", "记录漆面划痕、轮毂状态和内饰重点区域，确认服务项目。"],
  ["02", "预洗去砂", "高压预冲和泡沫软化表面污垢，降低手洗阶段摩擦风险。"],
  ["03", "分区精洗", "车身、轮毂、门缝与内饰分区处理，工具和毛巾独立管理。"],
  ["04", "交车复核", "灯光下检查水痕、玻璃雾面和触点清洁，确认后交车。"],
] as const;

const plans = [
  {
    title: "基础精洗",
    copy: "适合通勤车辆的日常清洁。",
    price: "68",
    suffix: "/次",
    featured: false,
    items: ["车身泡沫手洗", "轮毂轮胎清洁", "门边与脚垫冲洗", "车内简单吸尘"],
  },
  {
    title: "全车焕新",
    copy: "外观精洗加内饰触点深度清洁。",
    price: "168",
    suffix: "/次",
    featured: true,
    items: ["基础精洗全部项目", "内饰吸尘除味", "中控与皮革养护", "玻璃内外清洁"],
  },
  {
    title: "漆面养护",
    copy: "适合车漆暗淡、水痕明显的车辆。",
    price: "398",
    suffix: "/起",
    featured: false,
    items: ["全车精洗去污", "漆面深层洁净", "高亮保护镀膜", "养护建议记录"],
  },
];

const reviews = [
  ["“黑色车最怕太阳纹，这家预洗和擦车都很细，交车时门缝也没有水流出来。”", "林先生 · 特斯拉 Model 3"],
  ["“带娃车内饰容易脏，做完深度清洁以后味道轻了很多，安全座椅下面也处理了。”", "周女士 · 沃尔沃 XC60"],
  ["“预约很准时，价格也说得清楚。雨敌做完后高速下雨视野明显舒服。”", "陈先生 · 宝马 3 系"],
] as const;

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 16.92v2.42a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.48 19.48 0 0 1-6-6A19.79 19.79 0 0 1 2.12 3.64 2 2 0 0 1 4.11 1.5h2.42a2 2 0 0 1 2 1.72c.13.97.35 1.92.66 2.83a2 2 0 0 1-.45 2.11L7.72 9.18a16 16 0 0 0 7.1 7.1l1.02-1.02a2 2 0 0 1 2.11-.45c.91.31 1.86.53 2.83.66A2 2 0 0 1 22 16.92Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 2v4M16 2v4M3.5 9.5h17M5.5 4.5h13a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-12a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21s7-4.35 7-11a7 7 0 1 0-14 0c0 6.65 7 11 7 11Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function ChevronUpIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m6 15 6-6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#top" aria-label="曜净汽车洗护首页">
            <span className="brand-mark">
              <Image
                src="/logo-mark.png"
                alt=""
                width={36}
                height={36}
                className="brand-mark-image"
                priority
              />
            </span>
            <span className="brand-text">曜净汽车洗护</span>
          </a>
          <div className="nav-links" aria-label="页面导航">
            <a href="#services">服务</a>
            <a href="#process">流程</a>
            <a href="#pricing">套餐</a>
            <a href="#reviews">口碑</a>
            <a href="#booking">预约</a>
          </div>
          <a className="nav-action" href="tel:400-889-0318">
            <PhoneIcon />
            立即致电
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="汽车洗护店首屏">
          <div className="hero-inner">
            <p className="eyebrow">精洗 · 镀膜 · 内饰深度养护</p>
            <h1>曜净汽车洗护</h1>
            <p className="hero-copy">
              用细节把车洗回新鲜状态。标准化预洗、双桶手洗、漆面保护和内饰除菌，一次预约完成日常清洁到精致养护。
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#booking">
                <CalendarIcon />
                预约到店
              </a>
              <a className="button button-secondary" href="#pricing">
                <MenuIcon />
                查看套餐
              </a>
            </div>
            <div className="hero-stats" aria-label="门店数据">
              <div className="stat">
                <strong>45min</strong>
                <span>标准精洗平均用时</span>
              </div>
              <div className="stat">
                <strong>12项</strong>
                <span>车身与内饰检查</span>
              </div>
              <div className="stat">
                <strong>4.9</strong>
                <span>车主到店评分</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section alt" id="services">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="section-kicker">SERVICE</p>
                <h2>从日常洗护到漆面养护</h2>
              </div>
              <p className="section-note">
                每台车独立毛巾分区使用，轮毂、漆面、内饰工具分离，减少交叉污染和细微划痕。
              </p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div>
                    <div className="icon-box" aria-hidden="true">
                      {service.icon}
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.copy}</p>
                  </div>
                  <span className="tag">{service.tag}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section process-band" id="process">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="section-kicker">PROCESS</p>
                <h2>看得见的洗护流程</h2>
              </div>
              <p className="section-note">每一步都有对应耗材和检查点，交车前会复核水渍、缝隙残留和内饰触点。</p>
            </div>
            <div className="steps">
              {steps.map(([num, title, copy]) => (
                <article className="step" key={num}>
                  <span className="step-num">{num}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt" id="pricing">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="section-kicker">PACKAGES</p>
                <h2>清楚透明的洗护套餐</h2>
              </div>
              <p className="section-note">价格按常规轿车展示，SUV、MPV及特殊污渍会在接车检查后确认差价。</p>
            </div>
            <div className="pricing-grid">
              {plans.map((plan) => (
                <article className={`price-card${plan.featured ? " featured" : ""}`} key={plan.title}>
                  {plan.featured ? <span className="popular">热门</span> : null}
                  <h3>{plan.title}</h3>
                  <p className="price-sub">{plan.copy}</p>
                  <div className="price">
                    <span>¥</span>
                    <strong>{plan.price}</strong>
                    <span>{plan.suffix}</span>
                  </div>
                  <ul className="features">
                    {plan.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a className="button" href="#booking">
                    选择套餐
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="reviews">
          <div className="wrap split">
            <div className="before-after" aria-label="洗护质感展示">
              <span className="ba-line" aria-hidden="true" />
              <div className="ba-copy">
                <h3>车身更亮，缝隙更干净</h3>
                <p>我们重视肉眼容易忽略的位置：门把手、后视镜底座、轮毂边缘和脚垫夹角。</p>
              </div>
            </div>
            <div>
              <div className="section-head">
                <div>
                  <p className="section-kicker">REVIEWS</p>
                  <h2>车主口碑</h2>
                </div>
              </div>
              <div className="reviews">
                {reviews.map(([quote, author]) => (
                  <article className="review" key={author}>
                    <div className="stars" aria-label="五星评价">
                      ★★★★★
                    </div>
                    <blockquote>{quote}</blockquote>
                    <cite>{author}</cite>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section booking" id="booking">
          <div className="wrap booking-layout">
            <aside className="contact-panel">
              <p className="section-kicker">BOOKING</p>
              <h2>预约到店</h2>
              <p className="section-note">提交后门店会在营业时间内联系确认车况、套餐和到店时间。</p>
              <div className="contact-list">
                <div className="contact-item">
                  <PhoneIcon />
                  <div>
                    <strong>400-889-0318</strong>
                    <span>10:00 - 22:00 可预约</span>
                  </div>
                </div>
                <div className="contact-item">
                  <PinIcon />
                  <div>
                    <strong>城市中心店</strong>
                    <span>滨河路 88 号 B1 洗护区</span>
                  </div>
                </div>
                <div className="contact-item">
                  <CalendarIcon />
                  <div>
                    <strong>会员洗护日</strong>
                    <span>周三内饰养护 9 折</span>
                  </div>
                </div>
              </div>
            </aside>

            <BookingForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <span>© 2026 曜净汽车洗护 · 精致洗车与汽车美容</span>
          <a className="small-link" href="#top">
            返回顶部
            <ChevronUpIcon />
          </a>
        </div>
      </footer>
    </>
  );
}
