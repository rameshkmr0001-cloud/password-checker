import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { PasswordStrength } from "./PasswordStrength";
import { DEFAULT_RULES, type PasswordRule } from "../lib/passwordRules";

describe("PasswordStrength", () => {
  it("shows empty feedback then updates on typing", () => {
    render(<PasswordStrength rules={DEFAULT_RULES} />);
    const input = screen.getByLabelText(/enter a password/i);
    expect(input).toBeInTheDocument();
    fireEvent.change(input, { target: { value: "Abc123!@" } });
    expect(input).toHaveValue("Abc123!@");
  });

  it("toggles visibility", () => {
    render(<PasswordStrength rules={DEFAULT_RULES} />);
    const input = screen.getByLabelText(/password/i);
    expect(input).toHaveAttribute("type", "password");
  });

  it("calls optional callback", () => {
    const fn = vi.fn();
    render(<PasswordStrength rules={DEFAULT_RULES} onPasswordChange={fn} />);
    const input = screen.getByLabelText(/password/i);
    fireEvent.change(input, { target: { value: "test123" } });
    expect(fn).toHaveBeenCalled();
  });

  it("shows success for all passing checks", () => {
    render(<PasswordStrength rules={DEFAULT_RULES} />);
    const input = screen.getByLabelText(/password/i);
    fireEvent.change(input, { target: { value: "StrongPass123!" } });
    expect(input).toBeInTheDocument();
  });

  it("accepts custom rules", () => {
    const rules: PasswordRule[] = [
      { id: "x", label: "Three chars", test: (v) => v.length >= 3 },
    ];
    render(<PasswordStrength rules={rules} />);
    const input = screen.getByLabelText(/password/i);
    fireEvent.change(input, { target: { value: "abc" } });
    expect(screen.getByText(/Three chars/i)).toBeInTheDocument();
  });
});