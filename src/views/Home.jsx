import { useEffect, useRef, useState } from "react";
import VanillaTilt from "vanilla-tilt";
import cssIcon from "@/assets/images/CSS.svg";
import htmlIcon from "@/assets/images/HTML.svg";
import javaScriptIcon from "@/assets/images/JavaScript.svg";
import nodeIcon from "@/assets/images/Node.svg";
import reactIcon from "@/assets/images/React.svg";
import vueIcon from "@/assets/images/Vue.svg";
import styles from "./Home.module.styl";

const MOTTO = "Aspire to inspire until I expire";
const TYPING_INTERVAL = 150;
const SCROLL_SPEED = 20; // 每帧滚动的像素

const cardList = [
  {
    index: "01",
    title: "HTML",
    accent: "#e44d26",
    description: "语义化标签与文档结构",
    tags: ["Semantic", "DOM", "A11y"],
    preview: (
      <div className={styles["preview-dom"]}>
        <div className={styles["dom-node"]}>
          <span className={styles.tag}>&lt;header&gt;</span>
          <span className={styles["dom-bar"]} style={{ width: "55%" }} />
        </div>
        <div className={`${styles["dom-node"]} ${styles["dom-indent"]}`}>
          <span className={styles.tag}>&lt;main&gt;</span>
          <div className={styles["dom-grid"]}>
            <span />
            <span />
          </div>
        </div>
        <div className={styles["dom-node"]}>
          <span className={styles.tag}>&lt;footer&gt;</span>
          <span className={styles["dom-bar"]} style={{ width: "40%" }} />
        </div>
      </div>
    ),
    imageUrl: htmlIcon
  },
  {
    index: "02",
    title: "CSS",
    accent: "#2965f1",
    description: "现代布局、动画与视觉表现",
    tags: ["Flex", "Grid", "Animation"],
    preview: (
      <div className={styles["preview-css"]}>
        <div className={styles["css-stage"]}>
          <div className={styles["css-orb"]} />
          <div className={styles["css-glass"]} />
        </div>
        <div className={styles["css-rule"]}>
          <span className={styles.prop}>backdrop-filter</span>: <span className={styles.val}>blur(8px)</span>;
        </div>
      </div>
    ),
    imageUrl: cssIcon
  },
  {
    index: "03",
    title: "JavaScript",
    accent: "#f7df1e",
    description: "异步编程、原型链与 ESNext",
    tags: ["ES6+", "Promise", "Closure"],
    preview: (
      <pre className={styles["preview-code"]}>
        <code>
          <span className={styles.kw}>const</span> <span className={styles.fn}>fetchPost</span> = <span className={styles.kw}>async</span> () =&gt; {"{\n"}
          {"  "}<span className={styles.kw}>const</span> res = <span className={styles.kw}>await</span> <span className={styles.fn}>get</span>(<span className={styles.str}>&apos;/posts&apos;</span>);{"\n"}
          {"  "}<span className={styles.kw}>return</span> res.<span className={styles.prop}>data</span>;{"\n"}
          {"};"}
        </code>
      </pre>
    ),
    imageUrl: javaScriptIcon
  },
  {
    index: "04",
    title: "Vue",
    accent: "#42b883",
    description: "渐进式框架与响应式系统",
    tags: ["Reactivity", "SFC", "Pinia"],
    preview: (
      <pre className={styles["preview-code"]}>
        <code>
          <span className={styles.tag}>&lt;script setup&gt;</span>{"\n"}
          <span className={styles.kw}>const</span> count = <span className={styles.fn}>ref</span>(<span className={styles.num}>0</span>);{"\n"}
          <span className={styles.tag}>&lt;/script&gt;</span>{"\n"}
          <span className={styles.tag}>&lt;button&gt;</span>{"{{ count }}"}<span className={styles.tag}>&lt;/button&gt;</span>
        </code>
      </pre>
    ),
    imageUrl: vueIcon
  },
  {
    index: "05",
    title: "React",
    accent: "#61dafb",
    description: "组件化思维与 Hooks 生态",
    tags: ["JSX", "Hooks", "Fiber"],
    preview: (
      <pre className={styles["preview-code"]}>
        <code>
          <span className={styles.kw}>function</span> <span className={styles.fn}>Card</span>() {"{\n"}
          {"  "}<span className={styles.kw}>const</span> [on, setOn] = <span className={styles.fn}>useState</span>(<span className={styles.num}>true</span>);{"\n"}
          {"  "}<span className={styles.kw}>return</span> <span className={styles.tag}>&lt;Badge</span> <span className={styles.prop}>active</span>={"{on}"} <span className={styles.tag}>/&gt;</span>;{"\n"}
          {"}"}
        </code>
      </pre>
    ),
    imageUrl: reactIcon
  },
  {
    index: "06",
    title: "Node",
    accent: "#68a063",
    description: "服务端运行环境与工程化工具",
    tags: ["Stream", "HTTP", "CLI"],
    preview: (
      <div className={styles["preview-terminal"]}>
        <div>
          <span className={styles.prompt}>$</span> node server.js
        </div>
        <div className={styles["term-ok"]}>✓ Listening on :3000</div>
        <div className={styles["term-log"]}>
          <span className={styles.method}>GET</span> /api/posts <span className={styles.status}>200</span> 12ms
        </div>
      </div>
    ),
    imageUrl: nodeIcon
  }
];

const tiltOptions = {
  max: 25,
  speed: 400,
  glare: true, // 发光效果
  "max-glare": 0.5,
  scale: 0.8, // 缩放
  // 设备陀螺仪的旋转角度范围
  gyroscopeMinAngleX: -10,
  gyroscopeMaxAngleX: 10,
  gyroscopeMinAngleY: -10,
  gyroscopeMaxAngleY: 10
};

// 自动打字效果
function Motto() {
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (length >= MOTTO.length) return undefined;

    const timer = setTimeout(() => setLength(length + 1), TYPING_INTERVAL);
    return () => clearTimeout(timer);
  }, [length]);

  return <div className={styles.motto}>{MOTTO.slice(0, length)}_</div>;
}

function Card({ item }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;

    VanillaTilt.init(card, tiltOptions);
    const tilt = card.vanillaTilt;
    return () => {
      tilt.destroy();
      // mouseleave 触发的 reset 帧无法取消，保留元素引用以免其在销毁后访问 null
      tilt.element = card;
      // 仅移除 vanilla-tilt 创建的发光层，保留 React 渲染的卡片内容
      card.querySelector(".js-tilt-glare")?.remove();
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={styles["card-item"]}
      style={{
        "--accent": item.accent,
        background: `url("${item.imageUrl}") no-repeat right bottom/15% 15%`
      }}
    >
      <div className={styles["card-header"]}>
        <span className={styles["card-index"]}>{item.index}</span>
        <span className={styles["card-dot"]} />
      </div>
      <h3 className={styles["card-title"]}>{item.title}</h3>
      <p className={styles["card-desc"]}>{item.description}</p>
      <div className={styles["card-preview"]}>{item.preview}</div>
      <div className={styles["card-tags"]}>
        {item.tags.map(tag => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const contentRef = useRef(null);
  const frameRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  const scrollToContent = () => {
    const target = window.scrollY + contentRef.current.getBoundingClientRect().top;
    let current = window.scrollY;

    const step = () => {
      current = Math.min(current + SCROLL_SPEED, target);
      window.scrollTo(0, current);
      if (current < target) {
        frameRef.current = requestAnimationFrame(step);
      }
    };

    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(step);
  };

  return (
    <div className={styles.home}>
      <div className={styles["home-title"]}>
        <div className={styles["scroll-item"]} onClick={scrollToContent}>
          <span />
          <span>scroll</span>
        </div>
        <Motto />
      </div>
      <div ref={contentRef} className={styles["home-content"]}>
        <div className={styles["card-list"]}>
          {cardList.map(item => (
            <Card key={item.title} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
