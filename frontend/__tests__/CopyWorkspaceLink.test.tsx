import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import CopyWorkspaceLink, { workspaceLink } from "@/components/dashboard/CopyWorkspaceLink";

// jsdom has no real clipboard, so we give it a fake one in each test.
function fakeClipboard(writeText: (text: string) => Promise<void>) {
  Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
}

describe("CopyWorkspaceLink", () => {
  afterEach(() => vi.restoreAllMocks());

  it("builds a dashboard link with the workspace id", () => {
    expect(workspaceLink("https://example.com", "abc-123")).toBe(
      "https://example.com/dashboard?workspace=abc-123",
    );
  });

  it("copies the link and says so", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    fakeClipboard(writeText);

    render(<CopyWorkspaceLink workspaceId="abc-123" />);
    fireEvent.click(screen.getByRole("button", { name: "Copy my workspace link" }));

    expect(await screen.findByRole("button", { name: "Link copied!" })).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(`${window.location.origin}/dashboard?workspace=abc-123`);
  });

  it("shows the link to copy by hand if the browser blocks copying", async () => {
    fakeClipboard(vi.fn().mockRejectedValue(new Error("blocked")));

    render(<CopyWorkspaceLink workspaceId="abc-123" />);
    fireEvent.click(screen.getByRole("button", { name: "Copy my workspace link" }));

    await waitFor(() =>
      expect(screen.getByLabelText("Your workspace link")).toHaveValue(
        `${window.location.origin}/dashboard?workspace=abc-123`,
      ),
    );
  });
});
