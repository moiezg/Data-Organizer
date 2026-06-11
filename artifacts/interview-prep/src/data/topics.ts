export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Topic {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  theory: string;
  quiz: QuizQuestion[];
  sandbox: {
    starterCode: string;
    solutionCode: string;
  };
}

export const topics: Topic[] = [
  {
    id: "concurrency-threads",
    title: "Concurrency & Threads",
    difficulty: "Easy",
    description: "Understand the basics of concurrency and threads.",
    theory: `
      <h3>Introduction to Concurrency</h3>
      <p>Concurrency is the execution of the multiple instruction sequences at the same time. It happens in the operating system when there are several process threads running in parallel.</p>
      <p>Threads are lightweight processes that can execute concurrently. In JavaScript, concurrency is primarily achieved through the Event Loop, asynchronous callbacks, and Web Workers, but understanding the general concept of threads is crucial for backend systems.</p>
    `,
    quiz: [
      {
        id: "q1",
        question: "What is a thread?",
        options: ["A full operating system", "A lightweight process", "A database connection", "A network packet"],
        correctAnswer: 1,
        explanation: "A thread is the smallest sequence of programmed instructions that can be managed independently by a scheduler."
      },
      {
        id: "q2",
        question: "How does JavaScript primarily handle concurrency?",
        options: ["Multi-threading by default", "Event Loop and asynchronous operations", "Running multiple instances of the V8 engine", "It doesn't support concurrency"],
        correctAnswer: 1,
        explanation: "JavaScript is single-threaded but uses the Event Loop to handle asynchronous tasks concurrently."
      },
      {
        id: "q3",
        question: "What is the main difference between concurrency and parallelism?",
        options: ["They are the same thing", "Concurrency is about dealing with lots of things at once; parallelism is about doing lots of things at once", "Parallelism is older than concurrency", "Concurrency requires multiple CPUs"],
        correctAnswer: 1,
        explanation: "Concurrency is managing multiple tasks, while parallelism is executing them simultaneously."
      },
      {
        id: "q4",
        question: "Which of these is NOT a common issue in concurrent programming?",
        options: ["Race conditions", "Deadlocks", "Syntax errors", "Starvation"],
        correctAnswer: 2,
        explanation: "Syntax errors are compile-time or parsing issues, not specific to concurrency."
      }
    ],
    sandbox: {
      starterCode: `// Simulate concurrent tasks
const task1 = () => new Promise(resolve => setTimeout(() => resolve('Task 1 done'), 1000));
const task2 = () => new Promise(resolve => setTimeout(() => resolve('Task 2 done'), 500));

async function runTasks() {
  console.log('Starting tasks...');
  // TODO: Run tasks concurrently and log results
}

runTasks();
`,
      solutionCode: `// Simulate concurrent tasks
const task1 = () => new Promise(resolve => setTimeout(() => resolve('Task 1 done'), 1000));
const task2 = () => new Promise(resolve => setTimeout(() => resolve('Task 2 done'), 500));

async function runTasks() {
  console.log('Starting tasks...');
  const results = await Promise.all([task1(), task2()]);
  console.log(results);
}

runTasks();
`
    }
  },
  {
    id: "locks-sync",
    title: "Locks & Synchronization",
    difficulty: "Medium",
    description: "Learn how to control access to shared resources.",
    theory: `
      <h3>Locks & Synchronization</h3>
      <p>When multiple threads access shared resources, data corruption can occur. Synchronization mechanisms like locks are used to ensure that only one thread can access a resource at a time.</p>
      <p>A lock (or mutex) is a mechanism that enforces limits on access to a resource in an environment where there are many threads of execution.</p>
    `,
    quiz: [
      {
        id: "q1",
        question: "What is a lock used for?",
        options: ["To speed up execution", "To prevent multiple threads from accessing a shared resource simultaneously", "To allocate memory", "To start a new process"],
        correctAnswer: 1,
        explanation: "Locks ensure mutually exclusive access to shared resources, preventing data races."
      },
      {
        id: "q2",
        question: "What happens if a thread forgets to release a lock?",
        options: ["The program speeds up", "Other threads waiting for the lock will block indefinitely (Deadlock)", "The operating system automatically releases it", "Nothing happens"],
        correctAnswer: 1,
        explanation: "Failing to release a lock causes a deadlock, where other threads waiting for that lock hang forever."
      },
      {
        id: "q3",
        question: "Which concept is closely related to locks?",
        options: ["Garbage collection", "Mutex (Mutual Exclusion)", "Polymorphism", "Recursion"],
        correctAnswer: 1,
        explanation: "A Mutex is a type of lock that provides mutual exclusion."
      },
      {
        id: "q4",
        question: "Is locking an expensive operation?",
        options: ["No, it is free", "Yes, acquiring and releasing locks adds overhead and can reduce performance if overused", "Only in Java", "It reduces memory usage"],
        correctAnswer: 1,
        explanation: "Locks introduce overhead and can cause contention, slowing down highly parallel applications."
      }
    ],
    sandbox: {
      starterCode: `class Mutex {
  constructor() {
    this._locked = false;
    this._waiting = [];
  }
  
  async acquire() {
    // Implement acquire
  }
  
  release() {
    // Implement release
  }
}

// Test the mutex
async function test() {
  const m = new Mutex();
  let counter = 0;
  // TODO: Create multiple async functions that modify counter
}
test();`,
      solutionCode: `class Mutex {
  constructor() {
    this._locked = false;
    this._waiting = [];
  }
  
  acquire() {
    return new Promise(resolve => {
      if (!this._locked) {
        this._locked = true;
        resolve();
      } else {
        this._waiting.push(resolve);
      }
    });
  }
  
  release() {
    if (this._waiting.length > 0) {
      const resolve = this._waiting.shift();
      resolve();
    } else {
      this._locked = false;
    }
  }
}

async function test() {
  const m = new Mutex();
  let counter = 0;
  
  async function increment() {
    await m.acquire();
    try {
      let temp = counter;
      await new Promise(r => setTimeout(r, 10)); // simulate work
      counter = temp + 1;
      console.log('Counter:', counter);
    } finally {
      m.release();
    }
  }
  
  await Promise.all([increment(), increment(), increment()]);
}
test();`
    }
  },
  {
    id: "parallelism-vs-concurrency",
    title: "Parallelism vs Concurrency",
    difficulty: "Easy",
    description: "Understand the difference between parallel and concurrent execution.",
    theory: "<p>Concurrency is managing multiple tasks at once. Parallelism is executing multiple tasks at once.</p>",
    quiz: [
      { id: "q1", question: "Can you have concurrency without parallelism?", options: ["Yes", "No"], correctAnswer: 0, explanation: "Yes, a single-core CPU can multitask (concurrency) without truly running things at the exact same time (parallelism)." },
      { id: "q2", question: "Which requires multiple CPU cores?", options: ["Concurrency", "Parallelism"], correctAnswer: 1, explanation: "Parallelism inherently requires multiple processing units to execute tasks simultaneously." },
      { id: "q3", question: "Node.js's event loop is an example of?", options: ["Parallelism", "Concurrency"], correctAnswer: 1, explanation: "The event loop handles multiple I/O operations concurrently on a single thread." },
      { id: "q4", question: "Is MapReduce an example of parallelism?", options: ["Yes", "No"], correctAnswer: 0, explanation: "Yes, MapReduce divides work across multiple nodes to process data in parallel." }
    ],
    sandbox: {
      starterCode: "console.log('Implement concurrent vs parallel execution example');",
      solutionCode: "console.log('Implement concurrent vs parallel execution example');"
    }
  },
  {
    id: "race-conditions",
    title: "Race Conditions",
    difficulty: "Medium",
    description: "Understand how race conditions occur and how to fix them.",
    theory: "<p>A race condition occurs when two or more threads can access shared data and they try to change it at the same time.</p>",
    quiz: [
      { id: "q1", question: "What causes a race condition?", options: ["Syntax errors", "Unsynchronized access to shared state", "Using too many threads", "Slow network"], correctAnswer: 1, explanation: "Race conditions happen when the timing of events affects the correctness of operations on shared state." },
      { id: "q2", question: "How can you prevent a race condition?", options: ["Use global variables", "Ignore it", "Use synchronization mechanisms like locks", "Restart the server"], correctAnswer: 2, explanation: "Synchronization ensures mutually exclusive access." },
      { id: "q3", question: "Are race conditions deterministic?", options: ["Yes", "No"], correctAnswer: 1, explanation: "No, they depend on thread scheduling and timing, making them hard to reproduce." },
      { id: "q4", question: "Which operation is typically NOT atomic?", options: ["Read a boolean", "Write a boolean", "Incrementing an integer (i++)", "Null check"], correctAnswer: 2, explanation: "Incrementing requires read, add, and write steps." }
    ],
    sandbox: {
      starterCode: `let counter = 0;
async function inc() {
  let temp = counter;
  await new Promise(r => setTimeout(r, Math.random() * 10));
  counter = temp + 1;
}
async function run() {
  await Promise.all([inc(), inc(), inc()]);
  console.log('Expected 3, got:', counter);
}
run();`,
      solutionCode: `let counter = 0;
let p = Promise.resolve();
function inc() {
  p = p.then(async () => {
    let temp = counter;
    await new Promise(r => setTimeout(r, Math.random() * 10));
    counter = temp + 1;
  });
  return p;
}
async function run() {
  await Promise.all([inc(), inc(), inc()]);
  console.log('Expected 3, got:', counter);
}
run();`
    }
  },
  {
    id: "deadlocks",
    title: "Deadlocks",
    difficulty: "Medium",
    description: "Identify and prevent deadlocks.",
    theory: "<p>A deadlock is a situation where a set of processes are blocked because each process is holding a resource and waiting for another resource acquired by some other process.</p>",
    quiz: [
      { id: "q1", question: "What is a deadlock?", options: ["A fast network", "Processes waiting on each other indefinitely", "A database index", "A memory leak"], correctAnswer: 1, explanation: "Deadlock is a circular wait condition." },
      { id: "q2", question: "Which of these is a Coffman condition for deadlock?", options: ["Mutual exclusion", "High CPU usage", "Fast execution", "Garbage collection"], correctAnswer: 0, explanation: "Mutual exclusion is one of the four necessary conditions." },
      { id: "q3", question: "How to prevent deadlocks?", options: ["Use more memory", "Acquire locks in a consistent order", "Don't use threads", "Use older OS"], correctAnswer: 1, explanation: "Lock ordering prevents the circular wait condition." },
      { id: "q4", question: "What is starvation?", options: ["A deadlock", "A process is perpetually denied resources", "A memory error", "A fast process"], correctAnswer: 1, explanation: "Starvation means a process never gets the resources it needs, though it's not technically deadlocked." }
    ],
    sandbox: {
      starterCode: "console.log('Deadlock simulation');",
      solutionCode: "console.log('Fixed deadlock simulation');"
    }
  },
  {
    id: "cpu-bottlenecks",
    title: "CPU Bottlenecks",
    difficulty: "Hard",
    description: "Identify and solve CPU bottlenecks in backend systems.",
    theory: "<p>A CPU bottleneck occurs when the processor is fully utilized, causing tasks to queue up and system latency to increase.</p>",
    quiz: [
      { id: "q1", question: "Which is a sign of a CPU bottleneck?", options: ["100% CPU usage with high queue length", "High memory usage", "Network timeout", "Disk IO errors"], correctAnswer: 0, explanation: "High CPU utilization and queued runnables indicate a bottleneck." },
      { id: "q2", question: "How to solve a CPU bottleneck?", options: ["Add more RAM", "Optimize algorithms or scale horizontally", "Change database", "Restart computer"], correctAnswer: 1, explanation: "Optimizing the code or adding more CPUs (scaling out/up) helps." },
      { id: "q3", question: "Is parsing large JSON files CPU intensive?", options: ["Yes", "No"], correctAnswer: 0, explanation: "Yes, parsing and serializing large JSON structures can block the CPU." },
      { id: "q4", question: "What does 'blocking the event loop' mean in Node.js?", options: ["Running a long synchronous CPU task", "Waiting for a network request", "A memory leak", "Writing to a database"], correctAnswer: 0, explanation: "Synchronous CPU work prevents the event loop from processing other events." }
    ],
    sandbox: {
      starterCode: "console.log('CPU intensive task');",
      solutionCode: "console.log('Optimized CPU task');"
    }
  },
  {
    id: "memory-bottlenecks",
    title: "Memory Bottlenecks",
    difficulty: "Hard",
    description: "Identify and resolve memory leaks and excessive GC overhead.",
    theory: "<p>Memory bottlenecks occur when an application uses too much memory, leading to swapping or excessive garbage collection pauses.</p>",
    quiz: [
      { id: "q1", question: "What is a memory leak?", options: ["Forgetting a password", "Objects no longer needed are not garbage collected", "A fast CPU", "Disk failure"], correctAnswer: 1, explanation: "Unreleased references prevent garbage collection." },
      { id: "q2", question: "What happens when system runs out of physical memory?", options: ["It gets faster", "It uses swap space (disk), slowing down drastically", "It upgrades itself", "Nothing"], correctAnswer: 1, explanation: "Swapping to disk is extremely slow." },
      { id: "q3", question: "What is 'Stop the World' garbage collection?", options: ["A game", "All application threads are paused while GC runs", "A network protocol", "A database transaction"], correctAnswer: 1, explanation: "Major GC cycles often pause all application threads." },
      { id: "q4", question: "Which can cause a memory leak in Node.js?", options: ["Global variables storing endless arrays", "A simple API request", "A fast database query", "Using const instead of let"], correctAnswer: 0, explanation: "Unbounded global caches retain objects forever." }
    ],
    sandbox: {
      starterCode: "console.log('Memory leak example');",
      solutionCode: "console.log('Fixed memory leak');"
    }
  },
  {
    id: "io-bottlenecks",
    title: "I/O Bottlenecks",
    difficulty: "Medium",
    description: "Handle slow disk and network operations.",
    theory: "<p>I/O operations are significantly slower than CPU operations. Poor I/O handling limits scalability.</p>",
    quiz: [
      { id: "q1", question: "Which is generally the slowest operation?", options: ["Reading from CPU cache", "Reading from RAM", "Reading from SSD", "Network request"], correctAnswer: 3, explanation: "Network operations typically have the highest latency." },
      { id: "q2", question: "How to mitigate slow database reads?", options: ["Use a caching layer (e.g., Redis)", "Buy a faster keyboard", "Use synchronous I/O", "Remove indexes"], correctAnswer: 0, explanation: "Caching avoids repeated slow queries." },
      { id: "q3", question: "What is connection pooling?", options: ["A swimming pool", "Reusing a set of active database connections", "A memory leak", "A CPU architecture"], correctAnswer: 1, explanation: "Creating new connections is expensive; pooling reuses them." },
      { id: "q4", question: "What does 'non-blocking I/O' mean?", options: ["I/O operations block the CPU", "The thread can do other work while waiting for I/O", "I/O is instantaneous", "No I/O is allowed"], correctAnswer: 1, explanation: "Non-blocking allows threads to remain productive during I/O waits." }
    ],
    sandbox: {
      starterCode: "console.log('Simulating slow IO');",
      solutionCode: "console.log('Optimized IO');"
    }
  },
  {
    id: "executor-service",
    title: "ExecutorService",
    difficulty: "Medium",
    description: "Managing thread pools for efficient execution.",
    theory: "<p>In languages like Java, ExecutorService manages a pool of threads, avoiding the overhead of creating threads for every task.</p>",
    quiz: [
      { id: "q1", question: "Why use a thread pool?", options: ["To use more memory", "To reuse threads and limit resource consumption", "To slow down the app", "To avoid GC"], correctAnswer: 1, explanation: "Thread creation is costly; pooling reuses threads." },
      { id: "q2", question: "What happens if a thread pool is too large?", options: ["App runs infinitely fast", "Excessive context switching degrades performance", "Database drops tables", "No issues"], correctAnswer: 1, explanation: "Too many threads lead to high context switching overhead." },
      { id: "q3", question: "What happens if a thread pool is too small?", options: ["Tasks queue up and latency increases", "CPU is overutilized", "Memory leaks", "Nothing"], correctAnswer: 0, explanation: "Tasks wait in the queue if no threads are available." },
      { id: "q4", question: "Which is a common queue type for Executors?", options: ["BlockingQueue", "Array", "String", "HashMap"], correctAnswer: 0, explanation: "BlockingQueues handle producer-consumer scenarios gracefully." }
    ],
    sandbox: {
      starterCode: "console.log('Thread pool simulation');",
      solutionCode: "console.log('Thread pool simulation solution');"
    }
  },
  {
    id: "completable-future",
    title: "CompletableFuture",
    difficulty: "Hard",
    description: "Asynchronous programming pipelines.",
    theory: "<p>CompletableFutures (or Promises) allow chaining asynchronous operations without blocking threads.</p>",
    quiz: [
      { id: "q1", question: "What is the equivalent of CompletableFuture in JavaScript?", options: ["Callback", "Promise", "Integer", "Array"], correctAnswer: 1, explanation: "Promises represent eventual completion of async tasks." },
      { id: "q2", question: "Why avoid blocking on a CompletableFuture?", options: ["It causes syntax errors", "It defeats the purpose of async, wasting a thread", "It deletes data", "It uses less memory"], correctAnswer: 1, explanation: "Blocking waits for the result, tying up the calling thread." },
      { id: "q3", question: "What does 'thenApply' or 'then' do?", options: ["Throws an error", "Transforms the result of the previous stage", "Stops execution", "Blocks the thread"], correctAnswer: 1, explanation: "They chain operations asynchronously." },
      { id: "q4", question: "How to handle errors in a promise chain?", options: ["Ignore them", ".catch() or exceptionally()", "Restart server", "Write to console"], correctAnswer: 1, explanation: "Catch blocks handle exceptions in async pipelines." }
    ],
    sandbox: {
      starterCode: "console.log('Promise chain');",
      solutionCode: "console.log('Promise chain solution');"
    }
  },
  {
    id: "concurrent-hashmap",
    title: "ConcurrentHashMap",
    difficulty: "Hard",
    description: "Thread-safe data structures.",
    theory: "<p>ConcurrentHashMap provides thread-safe operations without locking the entire map, allowing high concurrency.</p>",
    quiz: [
      { id: "q1", question: "Why is ConcurrentHashMap faster than a synchronized map?", options: ["It uses no memory", "It locks only segments/buckets instead of the whole map", "It is written in C", "It skips hashing"], correctAnswer: 1, explanation: "Lock striping allows multiple threads to read/write concurrently." },
      { id: "q2", question: "Are reads blocked in ConcurrentHashMap?", options: ["Always", "Never (mostly)", "Only on Tuesdays", "Yes, fully blocked"], correctAnswer: 1, explanation: "Reads generally proceed without locks." },
      { id: "q3", question: "What happens on a hash collision?", options: ["App crashes", "Items go into a linked list or tree in the bucket", "It overrides the old value", "It throws an error"], correctAnswer: 1, explanation: "Standard collision resolution applies." },
      { id: "q4", question: "Can ConcurrentHashMap contain null keys?", options: ["Yes", "No"], correctAnswer: 1, explanation: "Many concurrent implementations forbid nulls to avoid ambiguity." }
    ],
    sandbox: {
      starterCode: "console.log('Concurrent map');",
      solutionCode: "console.log('Concurrent map solution');"
    }
  },
  {
    id: "countdown-latch",
    title: "CountDownLatch",
    difficulty: "Medium",
    description: "Wait for a set of operations to complete.",
    theory: "<p>A CountDownLatch allows one or more threads to wait until a set of operations being performed in other threads completes.</p>",
    quiz: [
      { id: "q1", question: "Can a CountDownLatch be reset?", options: ["Yes", "No"], correctAnswer: 1, explanation: "CountDownLatches are single-use." },
      { id: "q2", question: "What does await() do?", options: ["Decrements count", "Blocks until the count reaches zero", "Throws an error", "Starts a timer"], correctAnswer: 1, explanation: "It waits for the latch to open." },
      { id: "q3", question: "What does countDown() do?", options: ["Increments count", "Decrements the count", "Resets the latch", "Kills the thread"], correctAnswer: 1, explanation: "It signals that a task finished." },
      { id: "q4", question: "Alternative to CountDownLatch in JS?", options: ["setTimeout", "Promise.all()", "setInterval", "Array.map"], correctAnswer: 1, explanation: "Promise.all waits for multiple promises to resolve." }
    ],
    sandbox: {
      starterCode: `class CountDownLatch {
  constructor(count) {
    this.count = count;
  }
  // Implement await and countDown
}
`,
      solutionCode: `class CountDownLatch {
  constructor(count) {
    this.count = count;
    this.promise = new Promise(resolve => {
      this.resolve = resolve;
      if(count === 0) resolve();
    });
  }
  countDown() {
    this.count--;
    if(this.count === 0) this.resolve();
  }
  wait() {
    return this.promise;
  }
}
`
    }
  },
  {
    id: "semaphore",
    title: "Semaphore",
    difficulty: "Hard",
    description: "Control access to a shared resource with a counter.",
    theory: "<p>A semaphore maintains a set of permits. It's often used to restrict the number of threads that can access a resource.</p>",
    quiz: [
      { id: "q1", question: "What is a binary semaphore equivalent to?", options: ["An array", "A Mutex", "A database", "A string"], correctAnswer: 1, explanation: "A semaphore with 1 permit acts like a mutual exclusion lock." },
      { id: "q2", question: "What does acquire() do?", options: ["Adds a permit", "Takes a permit, blocking if none are available", "Deletes data", "Starts a thread"], correctAnswer: 1, explanation: "Acquiring claims a permit." },
      { id: "q3", question: "What does release() do?", options: ["Returns a permit", "Takes a permit", "Stops the app", "Pauses execution"], correctAnswer: 0, explanation: "It puts a permit back in the pool." },
      { id: "q4", question: "Can a thread release a semaphore it didn't acquire?", options: ["Yes", "No"], correctAnswer: 0, explanation: "Unlike a Mutex, semaphores generally don't have ownership." }
    ],
    sandbox: {
      starterCode: `class Semaphore {
  constructor(permits) {
    this.permits = permits;
    this.queue = [];
  }
  async acquire() {}
  release() {}
}`,
      solutionCode: `class Semaphore {
  constructor(permits) {
    this.permits = permits;
    this.queue = [];
  }
  acquire() {
    if (this.permits > 0) {
      this.permits--;
      return Promise.resolve();
    }
    return new Promise(resolve => this.queue.push(resolve));
  }
  release() {
    if (this.queue.length > 0) {
      const resolve = this.queue.shift();
      resolve();
    } else {
      this.permits++;
    }
  }
}`
    }
  },
  {
    id: "cyclic-barrier",
    title: "CyclicBarrier",
    difficulty: "Hard",
    description: "Synchronize threads at a common barrier point.",
    theory: "<p>A CyclicBarrier allows a set of threads to all wait for each other to reach a common barrier point.</p>",
    quiz: [
      { id: "q1", question: "Can a CyclicBarrier be reused?", options: ["No", "Yes"], correctAnswer: 1, explanation: "Unlike CountDownLatch, it resets after the barrier is tripped." },
      { id: "q2", question: "What happens when a thread calls await()?", options: ["It continues", "It blocks until all threads reach the barrier", "It stops the app", "It throws an error"], correctAnswer: 1, explanation: "Threads wait until the required number have arrived." },
      { id: "q3", question: "What happens if one waiting thread is interrupted?", options: ["The barrier breaks and others get an exception", "Nothing", "The barrier resets automatically", "The thread dies quietly"], correctAnswer: 0, explanation: "The barrier is considered broken." },
      { id: "q4", question: "What is an action that can run when the barrier trips?", options: ["Barrier Action", "Destructor", "Finalizer", "GC"], correctAnswer: 0, explanation: "CyclicBarrier allows specifying a runnable to execute when tripped." }
    ],
    sandbox: {
      starterCode: "console.log('Cyclic barrier simulation');",
      solutionCode: "console.log('Cyclic barrier solution');"
    }
  }
];
