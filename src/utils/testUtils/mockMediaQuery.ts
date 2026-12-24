import { vi, type Mock } from "vitest";
import { useMediaQuery } from "hooks/useMediaQuery/useMediaQuery";

vi.mock("hooks/useMediaQuery/useMediaQuery", () => ({
  useMediaQuery: vi.fn(),
}));

export const mockedUseMediaQuery = useMediaQuery as unknown as Mock;
