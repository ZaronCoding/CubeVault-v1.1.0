import Youtube from 'react-youtube-embed'

function Tutorials() {
    return (
        <div className='page-scroll' style={{
            display: 'flex',
            backgroundColor: 'black',
            color: 'yellow',
            textShadow: '0 0 20px yellow',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            margin: 0,
            flexDirection: 'column',
            gap: '3px',
            padding: '10px'
        }}>
            <h1>Tutorials are planned for v1.5.0!</h1>
            <p style={{ margin: 0 }}>- Cube Notation</p>
            <p style={{ margin: 0 }}>- Beginners Method</p>
            <p style={{ margin: 0 }}>- Tips for Beginners Method</p>
            <p style={{ margin: 0 }}>- Beginner CFOP: Cross + F2L</p>
            <p style={{ margin: 0 }}>- Beginner CFOP: Last Layer</p>
            <p style={{ margin: 0 }}>- Cross Tips</p>
            <p style={{ margin: 0 }}>- Full PLL</p>
            <p style={{ margin: 0 }}>- Advanced Intuitive F2L</p>
            <p style={{ margin: 0 }}>- Full OLL</p>
            <p style={{ margin: 0 }}>- Lookahead</p>
            <Youtube id="7lsLVVujIvg" />
        </div>
    )
}

export default Tutorials
