export default function Tabs({children, btnContent, BtnContainer = "menu"}) {
    // const BtnContainer = btnContainer; // optional one 
    // for optional two using direct capital in name of component or props for ex -> BtnContainer
    return <>
        <BtnContainer>
            {btnContent}
        </BtnContainer>
        {children}
    </>

}