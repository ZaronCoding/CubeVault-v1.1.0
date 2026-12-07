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
            height: '210px'
        }}>
            <h2 style={{
                textAlign: 'center',
                fontWeight: 'bold',
                margin: 0
            }}>{title}</h2>
            <Youtube id={id} />
        </div>
    )
}

export default TutorialCard
