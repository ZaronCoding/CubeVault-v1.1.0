function PBs({ pb, aotw }) {
    return (
        <div style={{
            display: 'grid',
            gridTemplateRows: 'auto auto',
            marginRight: '5px',
            textAlign: 'center'
        }}>
            <p style={{ margin: 0 }}>PB: {pb}</p>
            <p style={{ margin: 0 }}>ao12: {aotw}</p>
        </div>
    )
}

export default PBs
