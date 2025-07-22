import FiledSet from "@/components/FiledSet";

export default function JobCardInfoContainer() {
  return (
    <FiledSet label="Completed Job Card Details">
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
              <td>81491</td>
            </tr>
            <tr>
              <td>Customer :</td>
              <td>Adam</td>
            </tr>
            <tr>
              <td>Car Agency :</td>
              <td>ABC</td>
            </tr>
            <tr>
              <td>Model Year:</td>
              <td>2024-2025</td>
            </tr>
            <tr>
              <td>Car Type :</td>
              <td>demo car - demo model</td>
            </tr>
            <tr>
              <td>Car Color :</td>
              <td>Gray</td>
            </tr>
            <tr>
              <td>Cab No :</td>
              <td>1</td>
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
              <td>66660889</td>
            </tr>
            <tr>
              <td>Plate No :</td>
              <td>880011</td>
            </tr>
            <tr>
              <td>Entry Date :</td>
              <td>2023-04-17</td>
            </tr>
            <tr>
              <td>Entry Time :</td>
              <td>11:32:52</td>
            </tr>
            <tr>
              <td>Kilometers :</td>
              <td>110055</td>
            </tr>
            <tr>
              <td>Created By :</td>
              <td>Admin</td>
            </tr>
            <tr>
              <td>Engine :</td>
              <td>sillinder v8</td>
            </tr>
          </tbody>
        </table>
      </div>
    </FiledSet>
  );
}
