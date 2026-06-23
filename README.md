# ConcurrentAcademy 🚀

*An interactive concurrency learning and interview preparation platform.*

ConcurrentAcademy is a web-based learning platform designed to help software engineers master concurrent programming patterns, understand tricky concurrency concepts, and ace low-level systems design interviews. 

The platform offers a structured, hands-on curriculum that takes you from basic thread models to complex lock-free data structures.

---

## 📚 Curriculum & Topics

ConcurrentAcademy features a step-by-step curriculum covering:

1. **Concurrency & Threads** (Easy) — Basics of concurrency, process-level threading, and how runtime environments handle async execution.
2. **Locks & Synchronization** (Medium) — Mutual exclusion, mutexes, semaphores, and synchronizing access to shared resources.
3. **Deadlocks & Starvation** (Hard) — Analyzing dining philosophers, lock orders, deadlock prevention, and livelock situations.
4. **Thread Pools & Executors** (Medium) — Resource allocation, queue management, worker threads, and execution contexts.
5. **Producer-Consumer Pattern** (Medium) — Buffer limits, thread signaling, condition variables, and message queues.
6. **Concurrent Data Structures** (Hard) — Thread-safe queues, maps, lock-free bags, and compare-and-swap (CAS) loops.
7. **CompletableFutures / Promises** (Easy) — Asynchronous coordination, task chaining, error recovery, and event-driven patterns.
8. **Memory Visibility & Volatile** (Hard) — Cache coherence, CPU memory barriers, happens-before guarantees, and volatile variables.
9. **Read-Write Locks** (Medium) — Shared-read vs. exclusive-write locking strategy to maximize throughput.
10. **Fork-Join Framework** (Hard) — Work-stealing scheduling, divide-and-conquer processing, and parallel streams.
11. **Barriers & Latches** (Medium) — Coordinating multiple threads to meet at checkpoints before proceeding.
12. **Reactive Streams & Backpressure** (Medium) — Flow-control, publishers, subscribers, and non-blocking data pipelines.
13. **Actors & Message Passing** (Hard) — Erlang/Akka style share-nothing architecture and asynchronous message queues.
14. **Virtual Threads / Fibers** (Hard) — Lightweight user-space threads, green-threading, and high-concurrency scaling.

---

## ✨ Features

- **Theory Digests**: Detailed conceptual reviews, code patterns, and real-world scenarios for each topic.
- **Interactive Quizzes**: Multiple-choice questions with thorough explanations to test your understanding of core concepts.
- **Coding Sandbox**: A built-in code runner and editor that allows you to write concurrent code, test it, and verify against standard solution templates.
- **Gamified Achievements**: Earn XP, track your curriculum progress, and unlock accomplishments (like *First Blood* or *Concurrent Expert*) as you learn.

---

## 🛠️ Technology Stack

- **Framework**: [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vite.dev/)
- **Workspace Tool**: [pnpm Workspaces](https://pnpm.io/workspaces)
- **Styling**: [TailwindCSS](https://tailwindcss.com/) + [Radix UI](https://www.radix-ui.com/) (accessible components)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)

---

## 🚀 Running Locally

This project is set up as a **pnpm monorepo**. You can run the interactive frontend locally:

### 1. Install dependencies
From the root directory, run:
```bash
pnpm install
```

### 2. Start the Development Server
To run the interactive interview preparation app:
```bash
pnpm --filter @workspace/interview-prep dev
```

### 3. Access the Web App
Open your browser and navigate to **[http://localhost:5173](http://localhost:5173)**.

---

## 📝 License

This project is licensed under the MIT License.
