import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ComponentBrowser } from "../component-browser";

const replace = vi.fn();
let search = "";
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
  usePathname: () => "/components",
  useSearchParams: () => new URLSearchParams(search),
}));
vi.mock("@/components/gallery/component-card", () => ({
  ComponentCard: ({ component }: { component: { name: string } }) => <span>{component.name}</span>,
}));

describe("ComponentBrowser accessibility", () => {
  beforeEach(() => {
    replace.mockClear();
    search = "";
  });

  it("exposes the category filter as a group of toggle buttons, not tabs without panels", () => {
    search = "category=interactive";
    render(<ComponentBrowser />);
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();

    const group = screen.getByRole("group", { name: "Filter by category" });
    const buttons = within(group).getAllByRole("button");
    expect(buttons.length).toBeGreaterThan(1);
    const pressed = buttons.filter((b) => b.getAttribute("aria-pressed") === "true");
    expect(pressed).toHaveLength(1);
    expect(buttons.every((b) => b.hasAttribute("aria-pressed"))).toBe(true);
    expect(within(group).getByRole("button", { name: /^All \d+ components$/ })).toHaveAttribute("aria-pressed", "false");
  });

  it("updates the URL when a category button is pressed", () => {
    render(<ComponentBrowser />);
    const group = screen.getByRole("group", { name: "Filter by category" });
    const [, firstCategory] = within(group).getAllByRole("button");
    fireEvent.click(firstCategory);
    expect(replace).toHaveBeenCalledWith(expect.stringMatching(/^\/components\?category=/), { scroll: false });
  });

  it("labels the search field and hides its decorative icon", () => {
    render(<ComponentBrowser />);
    const input = screen.getByRole("searchbox", { name: "Search components" });
    const icon = input.parentElement?.querySelector("svg");
    expect(icon).toHaveAttribute("aria-hidden", "true");
  });
});
