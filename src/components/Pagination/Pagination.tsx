// import ReactPaginate from 'react-paginate';
import css from './Pagination.module.css';

interface PaginationProps {
  pageCount: number;
  currentPage: number;
  onPageChange: (selected: number) => void;
}

export default function Pagination({
    pageCount,
    currentPage,
    onPageChange,
}: PaginationProps) {
  const pages = Array.from(
    { length: pageCount },
    (_, index) => index + 1,
  );

  return (
    <div className={css.pagination}>
      {pages.map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={
            currentPage === page
              ? css.active
              : ''
          }
        >
          {page}
        </button>
      ))}
    </div>
  );
}
  
//     return (
//     <ReactPaginate
//           pageCount={pageCount}
//           forcePage={currentPage -1}
//           onPageChange={({ selected }) => onPageChange(selected + 1)}
//     containerClassName={css.pagination}
//     activeClassName={css.active}
//     previousLabel="<"
//     nextLabel=">"
//     />
//   );
// }