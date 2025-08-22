import React, { useState } from "react";
import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import { Homestyling } from "../HomePageStyle";
import DeleteIcon from "@mui/icons-material/Delete";
const HomePage = () => {
  const [transactiondata, setTransactionData] = useState([
    { id: 1, name: "Coffee", price: 50 },
    { id: 2, name: "Shopping", price: 1500 },
    { id: 3, name: "Metro Charges", price: 4000 },
  ]);
  const [data, setData] = useState({
    id: Date.now(),
    name: "",
    price: 0,
  });
  const [total, setTotal] = useState(10000);
  const [balance, setBalance] = useState(0);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setData({ ...data, [name]: value });
  };
  const submitNewData = () => {
    data && setTransactionData([...transactiondata, data]);
    setData({ id: Date.now(), name: "", price: 0 });
  };
  const deleteData = (Id: number) => {
    setTransactionData(
      transactiondata.filter((EachItem) => EachItem.id !== Id)
    );
  };
  const individualExpenses = transactiondata.reduce(
    (accumulator, currentValue) => {
      return Number(accumulator) + Number(currentValue.price);
    },
    0
  );
  return (
    <Box sx={Homestyling.parent}>
      <Paper sx={Homestyling.Box1} elevation={4}>
        <Typography sx={Homestyling.HeadFont}>Expense Tracker</Typography>
        <Paper elevation={5} sx={Homestyling.Box2}>
          <Typography sx={Homestyling.BalanceFont}>
            Balance :{balance}
          </Typography>
          <Typography sx={Homestyling.BalanceFont}>
            Transaction History
          </Typography>
        </Paper>
        <Box sx={Homestyling.MainBox}>
          <Paper elevation={5} sx={Homestyling.Child1}>
            <Box
              sx={{
                width: "100%",
                display: "flex",
                justifyContent: "space-evenly",
                mt: 2,
              }}
            >
              <Paper elevation={4} sx={Homestyling.IncomeBox}>
                <Typography sx={Homestyling.BalanceFont}>
                  Total:{total}
                </Typography>
              </Paper>
              <Paper elevation={4} sx={Homestyling.IncomeBox}>
                <Typography sx={Homestyling.BalanceFont}>
                  Total Expense:{individualExpenses}
                </Typography>
              </Paper>
            </Box>
            <Paper
              sx={{
                mt: "15px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-evenly",
                width: "55%",
                alignSelf: "center",
                height: "30vh",
                p: "10px",
                borderRadius: "12px",
                border: "1px solid",
              }}
              elevation={5}
            >
              <Typography sx={Homestyling.BalanceFont}>
                New Transaction
              </Typography>
              <TextField
                placeholder="Enter Expense"
                name="name"
                value={data.name}
                onChange={handleChange}
                inputProps={{ "data-testid": "InputField1" }}
              />
              <TextField
                placeholder="Enter Amount"
                name="price"
                type="number"
                value={data.price}
                onChange={handleChange}
                inputProps={{ "data-testid": "InputField2" }}
              />
              <Button
                variant="contained"
                color="warning"
                onClick={submitNewData}
                data-testid="submitButton"
              >
                Add Transaction
              </Button>
            </Paper>
          </Paper>
          <Paper elevation={5} sx={Homestyling.Child2}>
            {transactiondata.map((EachTran) => {
              return (
                <Paper
                  elevation={4}
                  sx={Homestyling.EachTransactionBox}
                  key={EachTran.id}
                  data-testid="EachTransactionBox"
                >
                  <Box
                    sx={{
                      display: "flex",
                      width: "60%",
                      justifyContent: "space-around",
                    }}
                  >
                    <Typography sx={Homestyling.TransactionFont}>
                      {EachTran.name}
                    </Typography>
                    <Typography sx={Homestyling.TransactionFont}>
                      {EachTran.price}
                    </Typography>
                  </Box>
                  <Box sx={{ width: "20%" }}>
                    <DeleteIcon
                      sx={{ color: "red" }}
                      onClick={() => {
                        deleteData(EachTran.id);
                      }}
                      data-testid="deleteIcon"
                    />
                  </Box>
                </Paper>
              );
            })}
          </Paper>
        </Box>
      </Paper>
    </Box>
  );
};

export default HomePage;
