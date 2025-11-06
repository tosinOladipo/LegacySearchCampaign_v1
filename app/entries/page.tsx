import PageHeader from "@/components/global/PageHeader";
import React from "react";
import Container from "@/components/global/Container";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getEntriesAction } from "@/utils/actions/entry/action";
import { User2Icon } from "lucide-react";
import Link from "next/link";

const page = async  (props : any) => {

    const title = "ENTRIES";
  const copy =
    "Thank you all for participating, please dheck your score points";

    const searchParams = await props.searchParams; // ✅ Await it
  const page = Number(searchParams?.page) || 1;

  const res = await getEntriesAction(page, 10);
  const { data, meta } = res;


  return (
    <section>
        <PageHeader pageTitle={title} pageCopy={copy} />
      <Container className="py-5">

        <Table>
      <TableCaption>A list of all entries.</TableCaption>
      <TableHeader className="text-white font-bold">
        <TableRow>
          <TableHead className="w-[100px] text-white font-bold text-lg"></TableHead>
          <TableHead className="text-white font-bold text-lg">Fullname</TableHead>
          <TableHead className="text-white font-bold text-lg">TV Year</TableHead>
          <TableHead className="text-right text-white font-bold text-lg">Points</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length > 0 ? (
              data.map((user: any) => (
          <TableRow key={user.id} className="text-lg border-b border-gray-800">
            <TableCell className="font-medium py-8 border-b border-gray-800"><User2Icon/></TableCell>
            <TableCell className="border-b border-gray-800">{user.firstname} {user.lastname}</TableCell>
            <TableCell className="border-b border-gray-800">{user.tvYear}</TableCell>
            <TableCell className="text-right border-b border-gray-800 font-bold">{user.totalPoint}</TableCell>
          </TableRow>
         ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="p-3 text-center text-gray-500">
                  No entries found
                </TableCell>
              </TableRow>
            )}
      </TableBody>
    </Table>


     {/* PAGINATION */}
      {meta && (
        <div className="flex items-center gap-3 mt-4">
          {meta.hasPrevPage && (
            <Link
              href={`?page=${meta.prevPage}`}
              className="px-3 py-2 border rounded-md hover:bg-gray-100"
            >
              Prev
            </Link>
          )}

          <span>
            Page {meta.page} of {meta.totalPages}
          </span>

          {meta.hasNextPage && (
            <Link
              href={`?page=${meta.nextPage}`}
              className="px-3 py-2 border rounded-md hover:bg-gray-100"
            >
              Next
            </Link>
          )}
        </div>
      )}
        
      </Container>
    </section>
  )
}

export default page 