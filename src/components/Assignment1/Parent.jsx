import ComponentA from "./ComponentA";
import ComponentB from "./ComponentB";
import ComponentC from "./ComponentC";

function Parent() {

    var name = 'Brendon Mccullum';

    var arrayOfNamesObj = [
        { name: 'Baz', team: 'NZ' },
        { name: 'Kohli', team: 'IN' },
        { name: 'Rohith', team: 'IN' },
        { name: 'Dhoni', team: 'IN' },
        { name: 'Gayle', team: 'WN' },
        { name: 'Abd', team: 'SA' },
    ];

    var obj = {
        name: 'Baz',
        team: 'NZ'
    }

    return (
        <div className="assignment-section">
            <h1>Assignment - 1</h1>
            <h2>From Parent Component</h2>
            <ComponentA name={name} />
            <ComponentB arrayOfNamesObj={arrayOfNamesObj} />
            <ComponentC obj={obj} />
        </div>
    )
}

export default Parent;
