import HomePage from "./HomePage";
import { fireEvent, render } from "@testing-library/react";
const TransactionData = [
  { id: 1, name: "Shopping", price: 200 },
  { id: 2, name: "Metocharges", price: 3000 },
  { id: 3, name: "Metocharges", price: 3000 },
];
describe("Expense Tracker", () => {
  test("when you want to add new Transaction", () => {
    const { getByTestId } = render(<HomePage />);
    const inputName = getByTestId("InputField1");
    const inputPrice = getByTestId("InputField2");
    fireEvent.change(inputName, { target: { value: "RandomText" } });
    fireEvent.change(inputPrice, { target: { value: "500" } });
    const addButton = getByTestId("submitButton");
    fireEvent.click(addButton);
    expect(getByTestId("EachTransactionBox")).toBeInTheDocument();
  });
  test("When I click Delete Icon, the corresponding data should be deleted", () => {
    const { getByTestId, queryByTestId } = render(<HomePage />);
    const deleteIcon = getByTestId("deleteIcon");
    fireEvent.click(deleteIcon);
    expect(queryByTestId("EachTransactionBox")).toBeNull();
    expect(TransactionData).toEqual([
      { id: 1, name: "Shopping", price: 200 },
      { id: 3, name: "Metocharges", price: 3000 },
    ]);
  });
});
