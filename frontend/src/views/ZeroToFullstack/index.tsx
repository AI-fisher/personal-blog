import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import CourseFooter from "./components/CourseFooter";
import LessonCard from "./components/LessonCard";
import Pagination from "./components/Pagination";
import { categories, lessons, tags } from "./courseData";
import styles from "./index.module.scss";

const PAGE_SIZE = 10;

export default function ZeroToFullstack() {
  const [searchParams] = useSearchParams();
  const [isAllTags, setIsAllTags] = useState(false);

  // 只接受已知的分类、标签和有效页码，其余参数忽略
  const category = categories.find(item => item.name === searchParams.get("category"))?.name;
  const tag = tags.find(item => item.name === searchParams.get("tag"))?.name;
  const filtered = lessons.filter(
    lesson => (!category || lesson.category === category) && (!tag || lesson.tags.includes(tag))
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const requestedPage = Number(searchParams.get("page"));
  const page = Number.isInteger(requestedPage) ? Math.min(Math.max(requestedPage, 1), pageCount) : 1;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [category, tag, page]);

  const getPageLink = (number: number) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (tag) params.set("tag", tag);
    params.set("page", String(number));
    return `?${params}`;
  };

  // 再次点击已选中的分类或标签时取消筛选
  const getFilterLink = (key: "category" | "tag", name: string, isActive: boolean) =>
    isActive ? "/zero-to-fullstack" : `?${new URLSearchParams({ [key]: name })}`;

  return (
    <div className={styles.page}>
      <main>
        <div className={styles.container}>
          <div className={styles.banner}>
            <h1>零到全栈</h1>
            <div className={styles.breadcrumb}>
              <Link to="/home">Home</Link>
              <span>/</span>
              <Link to="/zero-to-fullstack">零到全栈</Link>
            </div>
          </div>
        </div>

        <div className={`${styles.container} ${styles.content}`}>
          <div>
            <div className={styles.cards}>
              {filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map(lesson => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
            <Pagination page={page} pageCount={pageCount} getPageLink={getPageLink} />
          </div>

          <aside>
            <h5>Categories</h5>
            <ul className={styles.categories}>
              {categories.map(({ name, count }) => (
                <li key={name}>
                  <Link
                    to={getFilterLink("category", name, name === category)}
                    className={name === category ? styles.active : undefined}
                  >
                    {name} <span>( {count} )</span>
                  </Link>
                </li>
              ))}
            </ul>

            <h5>Tags</h5>
            <div className={styles.tags}>
              <ul>
                {tags.filter(({ name, isMain }) => isAllTags || isMain || name === tag).map(({ name, count }) => (
                  <li key={name}>
                    <Link
                      to={getFilterLink("tag", name, name === tag)}
                      className={name === tag ? styles.active : undefined}
                    >
                      {name} <span>{count}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <button type="button" className={styles["all-tags"]} onClick={() => setIsAllTags(prev => !prev)}>
                {isAllTags ? "收起标签" : "查看全部标签"}
              </button>
            </div>
          </aside>
        </div>
      </main>

      <CourseFooter />
    </div>
  );
}
