"use client";

import { useGetPokemonByNameQuery } from "@/lib/services/pokemonApi";
import Image from "next/image";
import { useState } from "react";

export default function Pokemon() {
  const [name, setName] = useState("pikachu");
  const { data, error, isLoading } = useGetPokemonByNameQuery(name, {
    skip: !name,
  });
  return (
    <div className="p-10">
      <h1>Pokemon Search</h1>
      <input
        type="text"
        className="border p-2"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {isLoading && <p>Loading...</p>}
      {error && <p>Error fetching pokemon</p>}
      {data?.sprites?.front_default && (
        <div>
          <h2>{data.name}</h2>
          <Image
            src={data.sprites.front_default}
            alt={data.name}
            width={200}
            height={200}
          />
        </div>
      )}
    </div>
  );
}
