import { useEffect, useRef, type CSSProperties } from "react";
import VanillaTilt, { type HTMLVanillaTiltElement, type TiltOptions } from "vanilla-tilt";
import type { CardProps } from "./index.d";
import styles from "./index.module.scss";

const tiltOptions: TiltOptions = {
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

export default function Card({ item }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return undefined;

    VanillaTilt.init(card, tiltOptions);
    // 类型声明未包含 element 字段，此处补充
    const tilt = (card as unknown as HTMLVanillaTiltElement).vanillaTilt as VanillaTilt & { element: HTMLElement };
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
      } as CSSProperties}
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
