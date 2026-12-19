import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SearchCommandProvider } from "../search-command";
import { SearchTrigger } from "../search-trigger";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

function renderSearch() {
  return render(
    <SearchCommandProvider>
      <SearchTrigger />
    </SearchCommandProvider>,
  );
}

describe("SearchCommandProvider", () => {
  it("opens with Ctrl+K, focuses the search field, and closes with Escape", async () => {
    renderSearch();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await act(async () => {
      fireEvent.keyDown(document, { key: "k", ctrlKey: true });
    });
    const dialog = screen.getByRole("dialog", { name: "Search" });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "Search components and pages" })).toHaveFocus();

    await act(async () => {
      fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
    });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("also toggles with Cmd+K", async () => {
    renderSearch();
    await act(async () => {
      fireEvent.keyDown(document, { key: "K", metaKey: true });
    });
    expect(screen.getByRole("dialog", { name: "Search" })).toBeInTheDocument();
    await act(async () => {
      fireEvent.keyDown(document, { key: "k", metaKey: true });
    });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("gives the search trigger buttons an accessible name", () => {
    renderSearch();
    const triggers = screen.getAllByRole("button", { name: "Search components" });
    expect(triggers).toHaveLength(2);
    expect(triggers[0]).toHaveAttribute("aria-keyshortcuts", "Control+K Meta+K");
  });

  it("hides the decorative search icon and Esc hint from assistive technology", async () => {
    renderSearch();
    await act(async () => {
      fireEvent.click(screen.getAllByRole("button", { name: "Search components" })[0]);
    });
    const dialog = screen.getByRole("dialog", { name: "Search" });
    for (const svg of dialog.querySelectorAll("svg")) expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(dialog.querySelector("kbd")).toHaveAttribute("aria-hidden", "true");
  });
});
