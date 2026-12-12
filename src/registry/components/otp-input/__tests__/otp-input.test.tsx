import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { OtpInput } from "../otp-input";

describe("OtpInput", () => {
  it("accepts digits typed into the input", () => {
    const onValueChange = vi.fn();

    render(<OtpInput onValueChange={onValueChange} />);

    const input = screen.getByRole("textbox", {
      name: "Verification code, 6 digits",
    });

    fireEvent.change(input, { target: { value: "123" } });

    expect(input).toHaveValue("123");
    expect(onValueChange).toHaveBeenCalledWith("123");
  });

  it("moves to the previous box and deletes its digit with Backspace", () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <OtpInput defaultValue="123" onValueChange={onValueChange} />,
    );

    const input = screen.getByRole("textbox", {
      name: "Verification code, 6 digits",
    });

    // Move from the end to the second digit before pressing Backspace.
    fireEvent.keyDown(input, { key: "ArrowLeft" });
    fireEvent.keyDown(input, { key: "ArrowLeft" });
    fireEvent.keyDown(input, { key: "Backspace" });

    expect(input).toHaveValue("13");
    expect(onValueChange).toHaveBeenCalledWith("13");

    const boxes = container.querySelectorAll(
      ".group > div[aria-hidden='true']",
    );
    expect(boxes[1]).toHaveClass("ring-[1.5px]");
    expect(boxes[0]).not.toHaveClass("ring-[1.5px]");
  });

  it("accepts a pasted full code and calls onComplete", () => {
    const onValueChange = vi.fn();
    const onComplete = vi.fn();

    render(
      <OtpInput
        onValueChange={onValueChange}
        onComplete={onComplete}
      />,
    );

    const input = screen.getByRole("textbox", {
      name: "Verification code, 6 digits",
    });

    // A browser paste updates the input value and dispatches its change event.
    fireEvent.change(input, { target: { value: "123456" } });

    expect(input).toHaveValue("123456");
    expect(onValueChange).toHaveBeenCalledWith("123456");
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete).toHaveBeenCalledWith("123456");
  });
});
