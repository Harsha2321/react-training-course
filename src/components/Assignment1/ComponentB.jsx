
export default function ComponentB({arrayOfNamesObj}) {
    return (
        <>
            <h3>Component B</h3>
            {arrayOfNamesObj.map(obj => (
                <p key={obj.name}>Name : {obj.name} ({obj.team})</p>
            ))}
        </>
    )
}