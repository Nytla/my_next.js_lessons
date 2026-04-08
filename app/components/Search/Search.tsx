'use client'
import { JSX, useState } from "react";
import { SearchProps } from "./Search.props";
import SearchStyles from "./Search.module.css";
import { Input } from "../Input/Input";
import { Button } from "../Button/Button";
import { FaSearch } from "react-icons/fa";
import { useRouter } from "next/router";
// import { useRouter } from "next/navigation";

export const Search = ({className,...props}: SearchProps): JSX.Element => {
    const [search, setSearch] = useState<string>('');
    const router = useRouter();
    const goToSearch = () => {
        router.push({
            pathname: '/search',
            query: {
                q: search
            }
        });
    };
    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key=='Enter') {
            goToSearch();
        }
    };
    return (
        <div aria-expanded="true" className={SearchStyles.wrapper} {...props}>
            <Input 
                placeholder="Search..." 
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={handleKeyDown}
            />
            <Button
                status="primary"
                onClick={()=> {goToSearch()}}
            >
                <FaSearch className={SearchStyles.search_icon} />
            </Button>
        </div>
    );
}