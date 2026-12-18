import { useParams } from 'react-router-dom';

function StudentDetails() {
  const { id } = useParams();

  return (
    <section>
      <h1>Student Details</h1>
      <p>Viewing profile for student ID: {id}</p>
    </section>
  );
}

export default StudentDetails;
