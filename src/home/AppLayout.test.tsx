import {fireEvent, screen} from "@testing-library/react";
import {afterEach,expect, test,vi} from "vitest";
import {renderAt} from "../test/render.tsx";
import {setLang} from "../lib/store.ts";
import {HomeDesk} from "./HomeDesk.tsx";
import {AreaNav} from "../ui/AreaNav.tsx";

afterEach(()=>{vi.unstubAllGlobals()});
test("library links, bookmarks and science search stay independent",()=>{
  vi.stubGlobal("matchMedia",()=>({matches:true,addEventListener:vi.fn(),removeEventListener:vi.fn()}));
  vi.stubGlobal("IntersectionObserver",class{observe(){}disconnect(){}unobserve(){}});
  vi.stubGlobal("ResizeObserver",class{observe(){}disconnect(){}unobserve(){}});
  setLang("vi");
  const {container}=renderAt("/",<HomeDesk/>);
  const field=screen.getByRole("searchbox");
  const mark=container.querySelector(".topic-bookmark-btn")!;
  expect(mark.closest("a")).toBeNull();
  fireEvent.click(mark);
  expect(location.pathname).toBe("/");
  expect(mark).toHaveAttribute("aria-pressed","true");
  fireEvent.change(field,{target:{value:"python"}});
  expect(container.querySelector(".science-list a")).not.toBeNull();
  expect(container.querySelector(".pillars")).toBeNull();
  fireEvent.change(field,{target:{value:"zzzzzzzz"}});
  expect(container.querySelector(".science-list")).toBeNull();
  fireEvent.click(screen.getByText("Xóa tìm kiếm"));
  expect(container.querySelector(".library-jump")).not.toBeNull();
});
test("subnavigation closes on Escape and restores focus",()=>{
  const {container}=renderAt("/",<AreaNav/>);
  const trigger=container.querySelector(".section-toggle")!;
  fireEvent.click(trigger);
  expect(trigger).toHaveAttribute("aria-expanded","true");
  fireEvent.keyDown(container.querySelector(".section-pages a")!,{key:"Escape"});
  expect(trigger).toHaveFocus();
  expect(trigger).toHaveAttribute("aria-expanded","false");
});
test("subnavigation names the page once when it shares the section's name",()=>{
  setLang("vi");
  const today=renderAt("/hom-nay",<AreaNav/>);
  expect(today.container.querySelector(".section-toggle")!.textContent).toBe("Hôm nay");
  today.unmount();
  const learn=renderAt("/",<AreaNav/>);
  expect(learn.container.querySelector(".section-toggle")!.textContent).toBe("Học / Chuyên đề");
});
