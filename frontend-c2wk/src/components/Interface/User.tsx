interface User {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    password:string;
    avatar: string;
    api_token: string | null;
}
export default User;