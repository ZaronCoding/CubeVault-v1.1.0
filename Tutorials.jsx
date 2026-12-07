import TutorialCard from './TutorialCard'

function Tutorials() {
    return (
        <div className='page-scroll' style={{
            display: 'flex',
            backgroundColor: 'black',
            textShadow: '0 0 20px yellow',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            margin: 0,
            flexDirection: 'column',
            gap: '3px'
        }}>
            <TutorialCard title='Cube Notation' id='NpEaa2P7qZI' />
            <TutorialCard title="Beginner's Method" id='NpEaa2P7qZI' />
            <TutorialCard title="Tips for Beginner's Method" id='NpEaa2P7qZI' />
            <TutorialCard title='Beginner CFOP: Cross + F2L' id='NpEaa2P7qZI' />
            <TutorialCard title='Beginner CFOP: Last Layer' id='NpEaa2P7qZI' />
            <TutorialCard title='Cross Tips' id='NpEaa2P7qZI' />
            <TutorialCard title='Full PLL' id='NpEaa2P7qZI' />
            <TutorialCard title='Advanced Intuitive F2L' id='NpEaa2P7qZI' />
            <TutorialCard title='Full OLL' id='NpEaa2P7qZI' />
            <TutorialCard title='Lookahead' id='NpEaa2P7qZI' />
        </div>
    )
}

export default Tutorials
