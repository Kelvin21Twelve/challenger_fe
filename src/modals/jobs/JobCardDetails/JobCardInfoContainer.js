import FiledSet from "@/components/FiledSet";

export default function JobCardInfoContainer({ data }) {
  const {
    car_engine,
    entry_date,
    entry_time,
    kilo_meters,
    cust_name,
    view_type,
    plate_no,
    agency,
    cab_no,
    color,
    job_no,
    model,
    phone,
    data: createdBy,
  } = data;

  return (
    <FiledSet label="Job Card Details">
      <div className="grid grid-cols-2 gap-4">
        <table>
          <thead className="hidden">
            <tr>
              <th>Field Name</th>
              <th>Field Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Job No :</td>
              <td>{job_no}</td>
            </tr>
            <tr>
              <td>Customer :</td>
              <td>{cust_name}</td>
            </tr>
            <tr>
              <td>Car Agency :</td>
              <td>{agency}</td>
            </tr>
            <tr>
              <td>Model Year :</td>
              <td>{model}</td>
            </tr>
            <tr>
              <td>Car Type :</td>
              <td>{view_type}</td>
            </tr>
            <tr>
              <td>Car Color :</td>
              <td>{color}</td>
            </tr>
            <tr>
              <td>Cab No :</td>
              <td>{cab_no}</td>
            </tr>
          </tbody>
        </table>

        <table>
          <thead className="hidden">
            <tr>
              <th>Field Name</th>
              <th>Field Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Phone :</td>
              <td>{phone}</td>
            </tr>
            <tr>
              <td>Plate No :</td>
              <td>{plate_no}</td>
            </tr>
            <tr>
              <td>Entry Date :</td>
              <td>{entry_date}</td>
            </tr>
            <tr>
              <td>Entry Time :</td>
              <td>{entry_time}</td>
            </tr>
            <tr>
              <td>Kilometers :</td>
              <td>{kilo_meters}</td>
            </tr>
            <tr>
              <td>Created By :</td>
              <td>{createdBy}</td>
            </tr>
            <tr>
              <td>Engine :</td>
              <td>{car_engine}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </FiledSet>
  );
}
