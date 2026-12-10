import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { loadContent } from "../scripts/lib/content.mjs";
import { escapeHtml, formatDate } from "../scripts/lib/render.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("目前課程包含已規劃的單元編號", async () => {
  const { site, courses } = await loadContent(path.join(projectRoot, "content"));
  assert.equal(site.title, "董老師課程教材分享平台");
  assert.equal(site.purpose, "依課程與單元查找教材取得檔案。");
  assert.equal(site.homepage_notice.url, "https://elearn2.fju.edu.tw/");
  assert.deepEqual(courses.map((course) => course.slug), [
    "1151-information-organization",
    "1151-reference-resources",
  ]);
  assert.deepEqual(courses[0].units.map((unit) => unit.unit), [0, 1, 2, 3, 4, 5, 6]);
  assert.deepEqual(courses[0].units.map((unit) => unit.code), ["1-00", "1-01", "1-02", "1-03", "1-04", "1-05", "1-06"]);
  assert.equal(courses[0].textbooks.length, 3);
  assert.equal(courses[0].textbooks[0].card_note, "搭配單元1-01,1-02及第二學期使用");
  assert.equal(courses[0].textbooks[1].card_note, "搭配單元1-05使用");
  assert.equal(courses[0].textbooks[2].card_description, "搭配單元1-06使用");
  assert.deepEqual(courses[0].textbooks.map((textbook) => textbook.slug), [
    "information-organization",
    "chinese-cataloging-rules-third-edition",
    "learn-descriptive-cataloging",
  ]);
  assert.equal(courses[0].course_note, "1-01單元以後的課程內容都有在TronClass提供pdf檔,此處額外提供可編輯的檔案，因此一樣的檔案會有2種檔案格式");
  assert.equal(courses[0].units[0].code, "1-00");
  assert.equal(courses[0].units[0].description_items.length, 5);
  assert.equal(courses[0].units[3].activities.length, 1);
  assert.equal(courses[0].units[3].activities[0].title, "1-03 標準號碼作業");
  assert.equal(courses[0].units[3].activities[0].attachments[0].url, "https://hrd819.github.io/io-copyright-1151-k7m4/");
  assert.equal(courses[1].textbooks.length, 1);
  assert.equal(courses[1].textbooks[0].slug, "reference-resources-and-services");
  assert.equal(courses[1].textbooks[0].card_note, "主要只需要前4章，搭配單元1-01、1-02使用");
  assert.equal(courses[1].course_note, "1-01單元以後的課程內容都有在TronClass提供pdf檔,此處額外提供可編輯的檔案，因此一樣的檔案會有2種檔案格式");
  assert.equal(courses[1].materials_note, "其餘使用的教材則為老師自編的講義，可在 TronClass 下載。");
  assert.equal(courses[1].units[0].code, "1-00");
  assert.equal(courses[1].units[0].title, "課程介紹");
  assert.equal(courses[1].units[0].activities.length, 1);
  assert.equal(courses[1].units[0].activities[0].title, "作業一");
  assert.equal(courses[1].units[0].activities[0].type, "Word（DOCX）");
  assert.equal(courses[1].units[0].activities[0].url, "https://www.dropbox.com/scl/fi/ssf5ofwjzyxxmaecoydfw/1151.docx?rlkey=739tygda9jz1xxez7cinovna0&dl=1");
  assert.equal(courses[1].units[0].activities[0].url_label, "下載作業一 Word（DOCX）檔案");
  assert.equal(courses[1].units[0].activities[0].deadline, "11 月 13 日上課前完成所有題目，繳交紙本並上傳電子檔至TronClass。");
  assert.equal(courses[1].units[0].activities[0].instructions, undefined);
  assert.equal(courses[1].units[0].description_items.length, 6);
  assert.equal(courses[1].units[2].supplements[0].url, "https://hrd819.github.io/information-retrieval-practice/");
  assert.deepEqual(courses[1].units[2].materials.map((material) => material.filename), [
    "1-02.參考資源利用與選擇ch3-4(47p)_261016.pptx",
    "1-02.參考資源利用與選擇ch3-4(47p)_261016.pdf",
  ]);
  assert.deepEqual(courses[1].units[3].materials.map((material) => material.filename), [
    "1-03.書目資源(190p)_2611112.pptx",
    "1-03.書目資源(190p).pdf",
  ]);
  assert.deepEqual(courses[1].units[4].materials.map((material) => material.filename), [
    "1-04.網路資源與搜索引擎(145p)_261112.pptx",
    "1-04.網路資源與搜索引擎(145p).pdf",
  ]);
  assert.equal(courses[1].units[4].materials.every((material) => new URL(material.dropbox_url).searchParams.get("dl") === "1"), true);
  assert.deepEqual(courses[0].units[4].materials.map((material) => material.filename), [
    "1-04卡片目錄(p79)_261028.pptx",
    "1-04卡片目錄(p79).pdf",
  ]);
  assert.equal(courses[0].units[4].materials.every((material) => new URL(material.dropbox_url).searchParams.get("dl") === "1"), true);
  assert.equal(courses[0].units[4].activities[0].attachments[0].url, "https://www.dropbox.com/scl/fo/hh2vm7m9g4dae8lb6b9h5/AHH4vdXqj4RujgrBEOJYxr8/%28%E4%BD%9C%E6%A5%AD2%291-04%E5%8D%A1%E7%89%87%E7%9B%AE%E9%8C%84%E8%AA%AA%E6%98%8E.pdf?rlkey=hqvuoegv9g4xzim0iyerlkfs9&dl=1");
  assert.equal(courses[1].units[3].activities_note, "本單元預計有數個線上作業；題目、連結與繳交方式待提供。");
  assert.equal(courses[0].units[5].supplements[0].url, "https://www.booklife.com.tw/baike-detail/9/1279");
  assert.equal(courses[0].units[5].activities[0].title, "(作業3)1-05中國編目規則作業");
  assert.equal(courses[0].units[5].activities[0].type, "Word（DOCX）");
  assert.equal(courses[0].units[5].activities[0].url, "https://www.dropbox.com/scl/fo/hh2vm7m9g4dae8lb6b9h5/ABRrjUdLfauDXiQzgyOwMSE/%28%E4%BD%9C%E6%A5%AD3%291-05%E4%B8%AD%E5%9C%8B%E7%B7%A8%E7%9B%AE%E8%A6%8F%E5%89%87%E4%BD%9C%E6%A5%AD.docx?rlkey=hqvuoegv9g4xzim0iyerlkfs9&dl=1");
  assert.equal(courses[0].units[6].materials[1].filename, "1-06.英美編目規則Ch3.補充_(36p).pdf");
  assert.equal(courses[0].units[6].activities[0].title, "(作業4)1-06英文編目作業");
  assert.equal(courses[0].units[6].activities[0].url, "https://www.dropbox.com/scl/fo/hh2vm7m9g4dae8lb6b9h5/AJWm1SchrcbYLh6UvMDZIEk/%28%E4%BD%9C%E6%A5%AD4%291-06%E8%8B%B1%E6%96%87%E7%B7%A8%E7%9B%AE%E4%BD%9C%E6%A5%AD.docx?rlkey=hqvuoegv9g4xzim0iyerlkfs9&dl=1");
  assert.equal(courses[0].units[6].activities[0].attachments[0].url, "https://is.gd/zm8A32");
  assert.deepEqual(courses[1].units.map((unit) => unit.unit), [0, 1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(courses[1].units.map((unit) => unit.code), ["1-00", "1-01", "1-02", "1-03", "1-04", "1-05", "1-06", "1-07", "1-08"]);
  assert.equal(courses[1].units[8].materials[1].filename, "1-08.人物資訊ch10(75p).pdf");
  assert.equal(courses[1].units[8].materials[1].dropbox_url, "https://www.dropbox.com/scl/fo/n6t58erhaxydbotcethla/AObTw72UQPV5PrsDZUblwkE/1-08.%E4%BA%BA%E7%89%A9%E8%B3%87%E8%A8%8Ach10%2875p%29.pdf?rlkey=06hzk7tsmxq2ulw7husgp5j1g&dl=1");
  assert.equal(courses[1].units[5].materials[1].filename, "1-05.新聞資訊_ch9-4_251121(90p).pdf");
  assert.equal(courses[1].units[5].supplements[0].title, "1-05.新聞資訊_補充)新聞的脈絡範例_媒體不會讓你看見的新聞190326.docx");
  assert.equal(courses[1].units[6].materials[1].filename, "1-06.媒體與資訊識讀(90p)_251120(p.36).pdf");
  assert.equal(courses[1].units[6].supplements[0].title, "1-06.媒體與資訊識讀_補充)郵寄兒童事實查核報告211019.docx");
  assert.equal(courses[1].activities.length, 1);
  const finalActivity = courses[1].activities[0];
  assert.deepEqual(finalActivity.instructions, [
    "請參考第二章p24-25、以及第七章的內容自主學習",
    "第17-18週的學習活動，可提前開始",
    "為個人作業",
    "表格可依個人需求調整",
  ]);
  assert.equal(new URL(finalActivity.url).searchParams.get("dl"), "1");
  assert.equal(finalActivity.attachments[0].url, "https://docs.google.com/document/d/1otUOA54iyoAamKOz20lB-HrZkS4pv6W6Axk_FWjgKQY/edit?tab=t.0#heading=h.gjdgxs");
  for (const course of courses) {
    for (const unit of course.units) {
      assert.doesNotMatch(unit.description, /正式文字說明待補|正式文字說明待教師補充|本單元為課程介紹；正式文字說明待補/);
    }
  }
});

test("正式教材提供個別 Dropbox 下載網址，未上傳教材維持 planned", async () => {
  const { courses } = await loadContent(path.join(projectRoot, "content"));
  const materials = courses.flatMap((course) => course.units.flatMap((unit) => unit.materials));
  const demos = materials.filter((material) => material.is_demo);
  const planned = materials.filter((material) => material.status === "planned");
  const informationOrganizationMaterials = courses[0].units.flatMap((unit) => unit.materials);
  const availableInformationOrganizationMaterials = informationOrganizationMaterials.filter((material) => material.status !== "planned");
  const referenceMaterials = courses[1].units.flatMap((unit) => unit.materials);
  const availableReferenceMaterials = referenceMaterials.filter((material) => material.status !== "planned");
  assert.equal(materials.length, 44);
  assert.equal(demos.length, 0);
  assert.equal(planned.length, 6);
  assert.equal(availableInformationOrganizationMaterials.length, 23);
  assert.equal(availableReferenceMaterials.length, 15);
  for (const material of demos) {
    assert.equal(material.is_demo, true);
    assert.match(material.dropbox_url, /^https:\/\/(?:[^/]+\.)?dropbox\.com\//);
  }
  for (const material of availableInformationOrganizationMaterials) {
    const url = new URL(material.dropbox_url);
    assert.equal(url.searchParams.get("dl"), "1");
    assert.equal(url.searchParams.has("subpath"), false);
    assert.ok(material.filename);
  }
  for (const material of availableReferenceMaterials) {
    const url = new URL(material.dropbox_url);
    assert.equal(url.searchParams.get("dl"), "1");
    assert.equal(url.searchParams.has("subpath"), false);
    assert.ok(material.filename);
  }
  for (const material of planned) assert.equal(material.dropbox_url, undefined);
  assert.equal(new URL(courses[0].textbooks[1].links[0].url).searchParams.get("dl"), "1");
});

test("輸出文字會進行 HTML escaping", () => {
  assert.equal(escapeHtml('<script>alert("x")</script>'), "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
  assert.equal(formatDate("2026-09-04"), "2026 年 9 月 4 日");
});

test("非 Dropbox 教材網址無法通過驗證", async () => {
  const temporaryRoot = await mkdtemp(path.join(os.tmpdir(), "accessible-course-test-"));
  const courseRoot = path.join(temporaryRoot, "courses", "sample-course");
  await mkdir(courseRoot, { recursive: true });
  await writeFile(path.join(temporaryRoot, "site.json"), JSON.stringify({ title: "A", purpose: "B", instructions: "C" }));
  await writeFile(path.join(courseRoot, "course.json"), JSON.stringify({ semester: "1", title: "T", slug: "sample-course", description: "D", order: 1 }));
  await writeFile(path.join(courseRoot, "unit-00.json"), JSON.stringify({
    unit: 0,
    title: "第 0 單元",
    description: "D",
    materials: [{ title: "M", description: "D", file_type: "PDF", dropbox_url: "https://example.com/file.pdf" }],
    supplements: [],
  }));
  await assert.rejects(loadContent(temporaryRoot), /Dropbox/);
});
