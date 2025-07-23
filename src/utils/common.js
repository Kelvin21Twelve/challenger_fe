import Swal from "sweetalert2";

export const showConfirmBox = async () =>
  Swal.fire({
    title: "Are you sure?",
    showCancelButton: true,
    showConfirmButton: true,
    cancelButtonText: "Cancel",
    confirmButtonText: "Yes, delete it!",
    cancelButtonColor: "rgb(221, 51, 51)",
    confirmButtonColor: "rgb(48, 133, 214)",
    text: "You won't be able to revert this!",
  });
