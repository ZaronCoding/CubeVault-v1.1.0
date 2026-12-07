import Youtube from 'react-youtube-embed'

function TutorialCard({ title, id }) {
    return (
        <div style={{
            background: '#111111',
            border: 'solid 3px yellow',
            borderRadius: '15px',
            boxShadow: '0 0 15px yellow',
            color: 'white',
            padding: '5px',
            boxSizing: 'border-box',
            margin: '5px',
            width: '95dvw',
            height: '250px'
        }}>
            <h2 style={{
                textAlign: 'center',
                fontWeight: 'bold',
                margin: 0,
                textShadow: '0 0 20px #666666'
            }}>{title}</h2>
            <Youtube id={id} />
        </div>
    )
}

export default TutorialCard
