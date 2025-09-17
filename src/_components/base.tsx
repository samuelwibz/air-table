// export default function BasesList() {
//   const { data: bases, isLoading, error } = api.base.getBasesByUser.useQuery();

//   if (isLoading) return <p>Loading...</p>;
//   if (error) return <p>Error: {error.message}</p>;
//   if (!bases || bases.length === 0) return <p>No bases found</p>;

//   return (
//     <ul>
//       {bases.map((base) => (
//         <li key={base.id}>{base.name}</li>
//       ))}
//     </ul>
//   );
// }
