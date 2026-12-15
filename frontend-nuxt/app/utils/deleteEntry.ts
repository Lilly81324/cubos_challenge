export default function deleteEntry(id: number) {
    const { data: response, status, error, refresh } = useFetch(`http://localhost:3000/charging-sessions/:${id}`, {method: 'DELETE'});
    console.log(status);
    console.log(error);
    console.log(response);
}