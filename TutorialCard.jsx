import Youtube from 'react-youtube-embed'

function TutorialCard({ title, id }) {
    return (
        <div style={{
            
        }}>
            <h2 style={{
            
            }}>{title}</h2>
            <Youtube id={id} />
        </div>
    )
}

export default TutorialCard
