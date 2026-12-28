

function PBs({ pb, aotw }) {
    return (
        <div style={{
            display: 'grid',
            gridTemplateRows: 'auto auto',
            marginRight: '5px',
            textAlign: 'center'
        }}>
            <p>PB: {pb}</p>
            <p>ao12: {aotw}</p>
        </div>
    )
}

export default PBs
