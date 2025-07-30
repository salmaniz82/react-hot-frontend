export default function Home() {
  return (
    <>
      <h1>REACT HANDS ON TRAINING</h1>
      <h4>Installation Options</h4>
      <ul className="list-no-bullets">
        <li>Installing, Booting Basic App</li>
        <li>Understanding JSX, Composition tree, Passing Props</li>
        <li>React Router Basic Setup, with Layout</li>
        <li>Conditional Renderering</li>
        <li>Binding Events</li>
        <li>State Immunutablity</li>
        <li>Side Effects</li>
        <li>Performance Optimization</li>
        <li>Hooks</li>
        <li>TypeScript</li>
      </ul>

      <h4>React 19, New features</h4>

      <ul>
        <li>newCompiler</li>
        <li>form action handler</li>
        <li>useActionState()</li>
        <li>useFormStatus()</li>
        <li>useTransition()</li>
        <li>use()</li>
        <li>useOptimistic</li>
        <li>Ref as props</li>
        <li>direct wrap context without need of .provider</li>
      </ul>

      <h4>React State in Built State Management Options</h4>
      <ul className="list-no-bullets">
        <li>useState()</li>
        <li>useReducer()</li>
        <li>useContext(), ContextProvider, createContext()</li>
      </ul>

      <h4>JavaScript Core</h4>

      <ul>
        <li>
          <strong>Closure :</strong>
          <p>
            A closure is a function that has access to variables from its outer
            (enclosing) function’s scope, even after the outer function has
            finished executing. This is possible because the inner function is
            declared lexically inside the outer function, and it remembers (or
            "closes over") the variables that were in scope when it was created.
          </p>
        </li>
      </ul>
    </>
  );
}
