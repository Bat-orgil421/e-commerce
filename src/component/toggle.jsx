export const Toggle = ({ishidden,setIshidden}) => {
    const htog = () => {
        setIshidden(!ishidden)
    }
    return(
        <p onClick={htog}>show/hide</p>
    );
}