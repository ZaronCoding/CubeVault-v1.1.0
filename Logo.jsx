

function Logo({onLogoClick}) {
    return (
        <h1 style={{
            touchAction: 'manipulate',
            backgroundColor: 'black',
            color: '#00FFFF',
            fontWeight: 'bold',
            fontSize: '20px',
            border: 'solid 2px #00FFFF',
            borderRadius: '20px',
            padding: '5px 10px',
            boxShadow: '0 0 20px #556666',
            marginLeft: '5px'
        }} onClick={onLogoClick}>CubeVault</h1>
    )
}

export default Logo
