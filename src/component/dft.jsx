export const Card = (props) => {
  return (
    // <div class="flex flex-row bg-slate-600 w-xs h-44 items-center rounded-lg justify-around rounded-tr-4xl rounded-bl-4xl">
    //   <div>
    //     <img
    //       src="https://i1.sndcdn.com/artworks-000101110655-4b3nkp-t500x500.jpg"
    //       alt=""
    //       class="h-38 ml-3 rounded-full"
    //     />
    //   </div>
    //   <div class="flex flex-col justify-center g-y-10 ml-4 border-l-2 h-full font-sans-serif text-xl text-white gap-4 px-3">
    //     <p class="flex text-center text-3xl">{props.garchig}</p>
    //     <p class="flex text-center text-lg">{props.tailbar}</p>
    //     <a class="flex text-center text-lg ">read more</a>
    //   </div>
    // </div>
    <>
      <p>sain uu {props.name}</p>
        <p>name :{props.name}</p>
        <p>age :{props.age}</p>
        <p>hobby :{props.hobby}</p>
    </>
  );
};
