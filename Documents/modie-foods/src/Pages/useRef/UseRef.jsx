// // import { useRef, useEffect } from 'react';

// // function UseRef() {
// //   const inputRef = useRef(null); // Initial value is null, input ref doesnot have a direct value
// //   console.log("input ref",inputRef);

// // //   useEffect(() => {
// // //     inputRef.current.focus(); // Focus the input when component mounts
// // //   }, []);

// //   return <input placeholder="Type here..." />
// // }

// // import { useRef } from 'react';

// // function TimerTracker() {
// //   const tickCount = useRef(0);

// //   const handleClick = () => {
// //     tickCount.current += 1;
// //     console.log(`Clicked ${tickCount.current} times` );
// //   };

// //   return <button onClick={handleClick}>Click me</button>;
// // }

// // import { useRef, useState } from 'react';

// // function UseRef() {
// //   const refCount = useRef(0); // Persistent reference to count without re-rendering
// //   const [stateCount, setStateCount] = useState(0); // State that triggers re-rendering


// //   const handleClick = () => {
// //     setStateCount(stateCount + 1); // This will trigger a re-render
// //     console.log(`Clicked stateCount: ${stateCount + 1}`); // Logs the updated state
    
// //     refCount.current += 1;
// //     console.log(`Clicked ${refCount.current} times`);
// //   };

// //   return (
// //     <div>
// //         <p>{stateCount} count for state</p>
// //         <button onClick={handleClick}>Click me</button>
// //         <p>{refCount.current} count for reference</p>
// //     </div>
    
// //   )
// // }

// import { useEffect, useRef, useState } from 'react';

// function UseRef() {
//     const refCount = useRef(null); // Persistent reference to count without re-rendering
//     console.log('Initial refCount:', refCount); // Logs: 0
    
//     useEffect(() => {
//       refCount.current.focus();
//       console.log('refCount after focus:', refCount.current); // Logs: 0
//     }, []);

//   return (
//     <div>
//         <input ref={refCount} placeholder="Type here..." />
//         {/* <h2>{stateCount} count for state</h2>
//         <button onClick={handleClick}>Click me</button>
//         <p>{refCount.current} count for reference</p> */}
//     </div>
    
//   )
// }

// // export default UseRef;
// export default UseRef;