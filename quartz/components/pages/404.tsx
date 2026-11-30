import { i18n } from "../../i18n"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
// @ts-expect-error Quartz's bundler imports inline scripts as browser-ready strings.
import missingChildScript from "../scripts/missing-child.inline"

const NotFound: QuartzComponent = ({ cfg }: QuartzComponentProps) => {
  const { error } = i18n(cfg.locale).pages
  const zh = cfg.locale?.startsWith("zh")

  return (
    <article class="popover-hint">
      <h1>404</h1>
      <p>{error.notFound}</p>
      <a class="internal" href="./">
        {error.home}
      </a>
      <section class="not-found-help" aria-labelledby="not-found-help-title">
        <h2 id="not-found-help-title">{zh ? "宝贝回家" : "Baby Come Home"}</h2>
        <p
          class="missing-child-status"
          role="status"
          data-loading={zh ? "正在获取寻亲信息…" : "Loading missing child notices…"}
          data-unavailable={
            zh
              ? "暂时无法读取寻亲卡片，请查看官方名单。"
              : "Notices unavailable. Please visit the official list."
          }
        />
        <div class="missing-child-grid" />
        <template class="missing-child-template">
          <article class="missing-child-card">
            <img class="missing-child-photo" alt="" referrerpolicy="no-referrer" decoding="async" />
            <h3 class="missing-child-name" />
            <dl>
              <div class="missing-child-date">
                <dt>{zh ? "失踪时间" : "Date missing"}</dt>
                <dd />
              </div>
              <div class="missing-child-location">
                <dt>{zh ? "失踪地点" : "Missing from"}</dt>
                <dd />
              </div>
              <div class="missing-child-registration">
                <dt>{zh ? "登记日期" : "Registered"}</dt>
                <dd />
              </div>
            </dl>
            <a class="missing-child-source" rel="noreferrer">
              {zh ? "查看官方原文" : "View the official notice"}
            </a>
          </article>
        </template>
        <div class="missing-child-contact">
          <h3>{zh ? "联系宝贝回家" : "Contact Baby Come Home"}</h3>
          <ul class="missing-child-phones">
            <li>
              {zh ? "工作日" : "Weekdays"} <a href="tel:+864353338090">0435-3338090</a>
            </li>
            <li>
              {zh ? "节假日" : "Holidays"} <a href="tel:+8613039194000">13039194000</a>
            </li>
          </ul>
          <div class="not-found-help-links">
            <a href="https://baobeihuijia.com/bbhj/channels/3.html" rel="noreferrer">
              {zh ? "查看官方名单" : "View the official list"}
            </a>
            <a href="https://reg.baobeihuijia.com/report/index.html" rel="noreferrer">
              {zh ? "提供线索" : "Report a tip"}
            </a>
          </div>
        </div>
      </section>
      <script
        dangerouslySetInnerHTML={{
          __html: `
          if (typeof fetchData !== "undefined") {
            fetchData.then(function(index) {
              var basePath = document.body.dataset.basepath || "";
              if (basePath.length > 1 && basePath.endsWith("/")) {
                basePath = basePath.slice(0, -1);
              }
              var pathname = window.location.pathname;
              var hasBasePrefix = basePath.length > 1 && pathname.startsWith(basePath);
              if (hasBasePrefix) {
                pathname = pathname.slice(basePath.length);
              }
              if (pathname.startsWith("/")) {
                pathname = pathname.slice(1);
              }
              if (pathname.endsWith("/")) {
                pathname = pathname.slice(0, -1);
              }
              if (pathname.endsWith(".html")) {
                pathname = pathname.slice(0, -5);
              }
              if (pathname.endsWith("/index")) {
                pathname = pathname.slice(0, -6);
              }
              var lowered = pathname.toLowerCase();
              if (lowered !== pathname && index[lowered] != null) {
                var prefix = hasBasePrefix ? basePath : "";
                var target = prefix + (prefix.endsWith("/") ? "" : "/") + lowered;
                window.location.replace(target);
              }
            });
          }
          `,
        }}
      />
    </article>
  )
}

NotFound.afterDOMLoaded = missingChildScript

export default (() => NotFound) satisfies QuartzComponentConstructor
