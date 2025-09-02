function fibonacci(n) {
  // Helper function untuk menghitung nilai fibonacci tunggal
  function fibValue(num) {
    // Base case
    if (num === 0) return 0;
    if (num === 1) return 1;
    
    // Recursive case: fib(n) = fib(n-1) + fib(n-2)
    return fibValue(num - 1) + fibValue(num - 2);
  }
  
  const result = [];
  for (let i = 0; i <= n; i++) {
    result.push(fibValue(i));
  }
  
  return result;
}

// Jangan hapus kode di bawah ini!
export default fibonacci;
