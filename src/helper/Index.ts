export const CommentStatusPretiffier = (status: string) => {
  switch (status) {
    case "PENDING":
      return "Awaiting approval";
    case "APPROVED":
      return "approved";
    case "REJECTED":
      return "rejected";
    case "SPAM":
      return "spam";
    default:
      return "unknown";
  }
};
