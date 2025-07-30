const [optimisticMessages, updateOptimisticMessages] = useOptimistic(
  messages,
  (state, action) => {
    switch (action.type) {
      case "add":
        return [{ ...action.payload, sending: true }, ...state];

      case "delete":
        return state.filter((todo) => todo._id !== action.payload.id);

      case "update":
        return state.map((todo) =>
          todo._id === action.payload.id
            ? { ...todo, ...action.payload.updates }
            : todo
        );

      default:
        return state;
    }
  }
);

// Usage:
updateOptimisticMessages({
  type: "add",
  payload: { id: 123, text: "hello" },
});

updateOptimisticMessages({
  type: "delete",
  payload: { id: 123 },
});

updateOptimisticMessages({
  type: "update",
  payload: {
    id: 123,
    updates: { text: "edited", sending: false },
  },
});
