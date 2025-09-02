function factorial(n) {

 // Base case: faktorial dari 0 dan 1 adalah 1
 if (n === 0 || n === 1) {
  return 1;
}

// Recursive case
return n * factorial(n - 1);
}

// Jangan hapus kode di bawah ini!
export default factorial;
