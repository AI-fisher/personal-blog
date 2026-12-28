import styles from "./Learn.module.styl";

// 参考项目中该页面仅有占位内容，"点击"、"取消" 未实现对应逻辑
export default function Learn() {
  return (
    <div className={styles.learn}>
      <div>点击</div>
      <div>取消</div>
    </div>
  );
}
