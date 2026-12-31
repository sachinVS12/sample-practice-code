// function getCheapset(products) {
//   const sorted = products.sort((a, b) => a.price - b.price);
//   return sorted[0];
// }

// function getCheapest(products) {
//   let sorted = products.toSorted((a, b) => b.price - a.price);
//   return sorted.at(0);
// }

// function getCheapest(products) {
//   let sorted = products.toSorted((a, b) => a.price - b.price);
//   return sorted.at(0);
// }

// const products = [
//   { name: "Laptop", price: 50000 },
//   { name: "Phone", price: 20000 },
//   { name: "Tablet", price: 15000 },
// ];

// console.log(getCheapest(products));

class DatabaseCursorStream {
  constructor(query) {
    this.query = query;
    this.connection = null;
  }

  // 1. Optional: Allows the stream object itself to be used with `await using`
  async [Symbol.asyncDispose]() {
    if (this.connection) {
      await this.connection.close();
      this.connection = null;
    }
  }

  // 2. Async generator handles streaming + guaranteed cleanup on `break` or error
  async *[Symbol.asyncIterator]() {
    this.connection = await openDbCursor(this.query);

    try {
      while (this.connection.hasRows()) {
        const row = await this.connection.nextRow();
        yield row;
      }
    } finally {
      // Runs automatically when:
      // - The loop finishes all rows naturally
      // - The caller runs `break` or `return` inside `for await...of`
      // - An exception is thrown inside the loop
      await this[Symbol.asyncDispose]();
    }
  }
}

// Simulated database cursor
async function openDbCursor(query) {
  console.log(`[DB] Opened cursor for: "${query}"`);
  let rows = ["Row 1", "Row 2", "Row 3", "Row 4"];
  return {
    hasRows: () => rows.length > 0,
    nextRow: async () => {
      await new Promise((r) => setTimeout(r, 100));
      return rows.shift();
    },
    close: async () => {
      await new Promise((r) => setTimeout(r, 100));
      console.log("[DB] Cursor connection closed safely!");
    },
  };
}

// Consumer code
async function processRecords() {
  // Using `await using` ensures cleanup even if an error happens BEFORE the loop starts
  await using stream = new DatabaseCursorStream("SELECT * FROM logs");

  for await (const row of stream) {
    console.log("Processing:", row);

    if (row === "Row 2") {
      console.log("Found target row, breaking out of loop...");
      break; // Triggers `finally` -> closes DB cursor immediately!
    }
  }

  console.log("Function finished.");
}

await processRecords();
