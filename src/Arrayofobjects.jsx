import './App.css';

function Arrayofobjects() {
    const s = [
        {
            id: 1,
            name: "sowmya",
            age: 20
        },
        {
            id: 2,
            name: "good",
            age: 21
        },
        {
            id: 3,
            name: "kadali",
            age: 22
        }
    ];

    return (
        <>
            <table border="1">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                    </tr>
                </thead>

                <tbody>
                    {s.map((i) => (
                        <tr key={i.id}>
                            <td>{i.name}</td>
                            <td>{i.age}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

export default Arrayofobjects;