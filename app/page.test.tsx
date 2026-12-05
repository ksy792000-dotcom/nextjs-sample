import { render, screen } from "@testing-library/react";

describe("Jest Test", () => {
  it("테스트가 정상적으로 실행되는지 확인", () => {
    render(<h1>Hello Jenkins!</h1>);

    expect(
      screen.getByText("Hello Jenkins!")
    ).toBeInTheDocument();
  });
});